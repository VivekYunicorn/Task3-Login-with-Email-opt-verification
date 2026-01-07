import type { HttpContext } from '@adonisjs/core/http'
import ExcelJS from 'exceljs'
import User from '#models/user'  // अपना model import करें

export default class ExportController {
  async exportUsers({ response }: HttpContext) {
    const users = await User.all()

    const workbook = new ExcelJS.Workbook()
    const worksheet = workbook.addWorksheet('Users')

    worksheet.columns = [
      { header: 'ID', key: 'id', width: 10 },
      { header: 'Name', key: 'name', width: 30 },
      { header: 'Email', key: 'email', width: 30 },
    ]

    // Rows add करें
    users.forEach((user) => {
      worksheet.addRow({
        id: user.id,
        name: user.fullName,
        email: user.email,
        // अपने fields add करें
      })
    })

    // Optional: Styling (header bold)
    worksheet.getRow(1).font = { bold: true }

    // Buffer में convert करें
    const buffer = await workbook.xlsx.writeBuffer()

    // Response में headers set करें और file download करवाएं
    response.header('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
    response.header('Content-Disposition', 'attachment; filename=users.xlsx')
    
    return response.send(buffer)
  }
}