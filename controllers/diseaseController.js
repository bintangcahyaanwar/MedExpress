'use strict';

const easyinvoice = require('easyinvoice');
const { Disease, Symtom, Treatment, User, Profile, DiseaseTreatment } = require('../models');
const { formatDate } = require('../helpers/helper');

const SENDER = {
  company: 'MedExpress',
  address: 'Jl. Kesehatan No. 1',
  zip: '12345',
  city: 'Jakarta',
  country: 'Indonesia'
};

class DiseaseController {
  static async list(req, res) {
    try {
      const search = (req.query.search || '').trim();
      const sort = ['asc', 'desc'].includes(req.query.sort) ? req.query.sort : '';
      const diseases = await Disease.getDiseases(search, sort);

      res.render('diseases', { title: 'Daftar Penyakit', diseases, search, sort });
    } catch (error) {
      res.send(error);
    }
  }

  static async addForm(req, res) {
    try {
      const { errors } = req.query;
      const symtoms = await Symtom.findAll({ order: [['name', 'ASC']] });
      const treatments = await Treatment.findAll({ order: [['name', 'ASC']] });

      res.render('disease-form', {
        title: 'Tambah Penyakit',
        mode: 'add',
        disease: {},
        symtoms,
        treatments,
        selected: [],
        errors: errors ? errors.split(',') : []
      });
    } catch (error) {
      res.send(error);
    }
  }

  static async add(req, res) {
    try {
      const { name, description, level, SymtompId, TreatmentIds } = req.body;
      const rawIds = [].concat(TreatmentIds || []);
      const selected = rawIds.map(Number).filter(Number.isInteger);

      const disease = await Disease.create({
        name: name ? name.trim() : null,
        description: description ? description.trim() : null,
        level: level || null,
        SymtompId: SymtompId || null,
        UserId: req.session.user.id
      });

      const rows = selected.map((id) => ({
        DiseaseId: disease.id,
        TreatmentId: id,
        status: 'Scheduled'
      }));
      await DiseaseTreatment.bulkCreate(rows);

      res.redirect('/diseases?success=' + encodeURIComponent(`Penyakit ${disease.name} berhasil ditambahkan`));
    } catch (error) {
      if (error.name === 'SequelizeValidationError') {
        const errors = error.errors.map(el => el.message);
        return res.redirect(`/diseases/add?errors=${encodeURIComponent(errors.join(','))}`);
      }
      res.send(error);
    }
  }

  static async editForm(req, res) {
    try {
      const { id } = req.params;
      const { errors } = req.query;
      const disease = await Disease.findByPk(id);

      if (!disease) {
        return res.redirect('/diseases?error=' + encodeURIComponent('Penyakit tidak ditemukan'));
      }

      const symtoms = await Symtom.findAll({ order: [['name', 'ASC']] });
      const treatments = await Treatment.findAll({ order: [['name', 'ASC']] });

      res.render('disease-form', {
        title: 'Edit Penyakit',
        mode: 'edit',
        disease,
        symtoms,
        treatments,
        selected: [],
        errors: errors ? errors.split(',') : []
      });
    } catch (error) {
      res.send(error);
    }
  }

  static async edit(req, res) {
    try {
      const { id } = req.params;
      const { name, description, level, SymtompId } = req.body;
      const disease = await Disease.findByPk(id);

      if (!disease) {
        return res.redirect('/diseases?error=' + encodeURIComponent('Penyakit tidak ditemukan'));
      }

      await disease.update({
        name: name ? name.trim() : null,
        description: description ? description.trim() : null,
        level: level || null,
        SymtompId: SymtompId || null
      });

      res.redirect('/diseases?success=' + encodeURIComponent(`Penyakit ${disease.name} berhasil diubah`));
    } catch (error) {
      if (error.name === 'SequelizeValidationError') {
        const errors = error.errors.map(el => el.message);
        return res.redirect(`/diseases/${req.params.id}/edit?errors=${encodeURIComponent(errors.join(','))}`);
      }
      res.send(error);
    }
  }

  static async updateStatus(req, res) {
    try {
      const { diseaseId, treatmentId } = req.params;
      const status = typeof req.body.status === 'string' ? req.body.status.trim() : null;

      const [updatedCount] = await DiseaseTreatment.update(
        { status },
        { where: { DiseaseId: diseaseId, TreatmentId: treatmentId } }
      );

      if (updatedCount === 0) {
        return res.redirect('/diseases?error=' + encodeURIComponent('Data treatment pada penyakit tidak ditemukan'));
      }

      res.redirect('/diseases?success=' + encodeURIComponent('Status treatment berhasil diperbarui'));
    } catch (error) {
      if (error.name === 'SequelizeValidationError') {
        const errors = error.errors.map(el => el.message).join(', ');
        return res.redirect('/diseases?error=' + encodeURIComponent(errors));
      }
      res.send(error);
    }
  }

  static destroy(req, res) {
    const { id } = req.params;
    let deletedName = '';

    Disease.findByPk(id)
      .then(function(disease) {
        if (!disease) {
          return res.redirect('/diseases?error=' + encodeURIComponent('Penyakit tidak ditemukan'));
        }

        deletedName = disease.name;
        return disease.destroy();
      })
      .then(function(destroyedResult) {
        if (destroyedResult) {
          return res.redirect(
            '/diseases?success=' + encodeURIComponent(`Penyakit ${deletedName} berhasil dihapus`)
          );
        }
      })
      .catch(function(error) {
        console.log(error);
        res.send(error);
      });
  }

  static async invoice(req, res) {
    try {
      const { id } = req.params;
      const disease = await Disease.findByPk(id, { include: Treatment });

      if (!disease) {
        return res.redirect('/diseases?error=' + encodeURIComponent('Penyakit tidak ditemukan'));
      }

      if (disease.Treatments.length === 0) {
        return res.redirect('/diseases?error=' + encodeURIComponent(`Penyakit ${disease.name} belum memiliki treatment untuk ditagihkan`));
      }

      const buyer = await User.findByPk(req.session.user.id, { include: Profile });

      const { pdf } = await easyinvoice.createInvoice({
        mode: 'development',
        sender: SENDER,
        client: {
          company: buyer.Profile?.fullName || buyer.email,
          address: buyer.email,
          country: 'Indonesia'
        },
        information: {
          number: `MED-${String(disease.id).padStart(4, '0')}`,
          date: formatDate(new Date())
        },
        products: disease.Treatments.map((treatment) => ({
          quantity: 1,
          description: `${treatment.name} (${treatment.category})`,
          taxRate: 0,
          price: treatment.price
        })),
        settings: { currency: 'IDR' }
      }, { output: 'base64' });

      const slug = disease.name.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
      res.attachment(`invoice-${slug}.pdf`).send(Buffer.from(pdf, 'base64'));
    } catch (error) {
      res.send(error);
    }
  }
}

module.exports = DiseaseController;