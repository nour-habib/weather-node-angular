import express from 'express';
import { weather } from './service.js';
import { exportData } from './export.js';

const router = express.Router();

router.post('/save', async (req, res, next) => {
    try 
    {
      const result = await weather.save(req.body);
      res.status(201).json(result);
    } 
    catch (err) 
    {
      next(err);
    }

  });


router.post('/export', async (req, res, next) => {
  try
  {
    const result = await exportData(req.body.format);
    res.setHeader('Content-Type', result.contentType);
    res.attachment(result.filename);
    res.send(result.buffer);
  }
  catch (err)
  {
    next(err);
  }

});

router.post('/update', async (req, res, next) => {
  try
  {
    await weather.update(req.body);
    res.status(200).json({ updated: req.body.id });

  }
  catch(error)
  {
    next(error);
  }
});

router.post('/delete', async (req, res, next) =>{
  try
  {
    const result = await weather.remove(req.body.id);
    res.status(201).json({ deleted: req.body.id });

  }
  catch (err)
  {
    next(err);

  }
});

router.get('/weather/data', async (req, res, next) => {
    try {
      res.json(await weather.getData());
    } catch (err) {
      next(err);
    }
  });

console.log('Registered routes:', router.stack.map((l) => `${Object.keys(l.route?.methods ?? {}).join(',').toUpperCase()} ${l.route?.path}`));

export default router;