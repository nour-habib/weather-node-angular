import ExcelJS from 'exceljs';
import PDFDocument from 'pdfkit-table';
import { weather } from './service.js';



export async function exportData(format)
{
    const data  = await weather.getData();

    const rows = data.map((row) => ({
        city: row.city,
        country: row.country,
        date: row.date,
        max_temp: row.max_temp[0],
        min_temp: row.min_temp[0],
        avg_temp: row.avg_temp[0],
    }));

    if (rows.length < 1)
        {
            console.log("No data to export");
        }

    const columns = Object.keys(rows[0]).map((key) => ({
        header: key.toUpperCase(),
        key: key,
        width: 20,
    }));


    if (format === 'json')
    {
        const json = JSON.stringify(rows, null, 2);
            return {
                buffer: Buffer.from(json, 'utf-8'),
                contentType: 'application/json',
                filename: 'exportedData.json',

            };
        

    }
    else if (format === 'excel' || format === 'csv')
    {
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Export');
        worksheet.columns = columns;
        worksheet.addRows(rows);

        let buffer;

        if(format === 'excel')
        {
            buffer = await workbook.xlsx.writeBuffer();
            return {
                buffer,
                contenType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                filename: 'exportedData.xlsx'
            };

        }
        else
        {
            buffer = await workbook.csv.writeBuffer();

            return{
                buffer,
                contentType: 'text/csv',
                filename: 'exportedData.csv',
            };
        }
    }
    else if(format === 'pdf')
    {
        const buffer = await new Promise((resolve, reject) => {
            const doc = new PDFDocument({ margin: 30, size: 'A4' });
            const chunks = [];

            doc.on('data', (chunk) => chunks.push(chunk));
            doc.on('end', () => resolve(Buffer.concat(chunks)));
            doc.on('error',reject);

            const table = {
                title: 'Exported Weather Data',
                headers: Object.keys(rows[0]),
                rows: rows.map((row) => Object.values(row).map(String)),
            };

            doc.table(table).then(() => doc.end()).catch(reject);

        });

        return {
            buffer,
            contentType: 'application/pdf',
            filename: 'exportedData.pdf'
        };
        
    }

}