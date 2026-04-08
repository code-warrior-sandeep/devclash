import { jsPDF } from 'jspdf';

export function generateCertificate(name, registrationNumber) {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4'
  });

  const width = doc.internal.pageSize.getWidth();
  const height = doc.internal.pageSize.getHeight();

  // Background
  doc.setFillColor(10, 10, 20);
  doc.rect(0, 0, width, height, 'F');

  // Outer border - double line
  doc.setDrawColor(0, 212, 255);
  doc.setLineWidth(2);
  doc.rect(8, 8, width - 16, height - 16);

  doc.setDrawColor(168, 85, 247);
  doc.setLineWidth(0.5);
  doc.rect(12, 12, width - 24, height - 24);

  // Inner decorative border
  doc.setDrawColor(0, 212, 255);
  doc.setLineWidth(0.3);
  doc.rect(16, 16, width - 32, height - 32);

  // Corner decorations
  const cornerSize = 15;
  const corners = [
    [16, 16], [width - 16 - cornerSize, 16],
    [16, height - 16 - cornerSize], [width - 16 - cornerSize, height - 16 - cornerSize]
  ];
  doc.setDrawColor(6, 255, 208);
  doc.setLineWidth(1);
  corners.forEach(([x, y]) => {
    doc.line(x, y, x + cornerSize, y);
    doc.line(x, y, x, y + cornerSize);
  });

  // Top decorative line
  doc.setDrawColor(0, 212, 255);
  doc.setLineWidth(0.5);
  const lineY = 45;
  doc.line(40, lineY, width - 40, lineY);

  // Title: "CERTIFICATE OF REGISTRATION"
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(0, 212, 255);
  doc.text('CERTIFICATE OF REGISTRATION', width / 2, 35, { align: 'center' });

  // Event name
  doc.setFontSize(32);
  doc.setTextColor(168, 85, 247);
  doc.text('DEVCLASH', width / 2, 60, { align: 'center' });

  doc.setFontSize(12);
  doc.setTextColor(200, 200, 220);
  doc.text('Coding & Development Competition', width / 2, 70, { align: 'center' });

  // Decorative line after event name
  doc.setDrawColor(168, 85, 247);
  doc.line(80, 76, width - 80, 76);

  // "This is to certify that"
  doc.setFontSize(13);
  doc.setTextColor(180, 180, 200);
  doc.text('This is to certify that', width / 2, 90, { align: 'center' });

  // Participant Name
  doc.setFontSize(28);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text(name.toUpperCase(), width / 2, 108, { align: 'center' });

  // Underline for name
  const nameWidth = doc.getTextWidth(name.toUpperCase());
  doc.setDrawColor(0, 212, 255);
  doc.setLineWidth(0.8);
  doc.line(width / 2 - nameWidth / 2, 112, width / 2 + nameWidth / 2, 112);

  // Registration text
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(180, 180, 200);
  doc.text('has successfully registered for the DEVCLASH – Coding & Development Competition', width / 2, 125, { align: 'center' });

  // Registration number
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(6, 255, 208);
  doc.text(`Registration No: ${registrationNumber}`, width / 2, 140, { align: 'center' });

  // Event dates
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(150, 150, 170);
  doc.text('Event Date: 14 April 2026', width / 2, 152, { align: 'center' });

  // Bottom decorative line
  doc.setDrawColor(0, 212, 255);
  doc.setLineWidth(0.5);
  doc.line(40, 162, width - 40, 162);

  // Footer sections
  doc.setFontSize(10);
  doc.setTextColor(200, 200, 220);
  
  // Left: Organizer
  doc.setFont('helvetica', 'bold');
  doc.text('Event Coordinator', 60, 175, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setLineWidth(0.3);
  doc.setDrawColor(100, 100, 120);
  doc.line(35, 178, 85, 178);
  doc.text('DEVCLASH Team', 60, 183, { align: 'center' });

  // Right: HOD
  doc.setFont('helvetica', 'bold');
  doc.text('Head of Department', width - 60, 175, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.line(width - 85, 178, width - 35, 178);
  doc.text('Computer Application', width - 60, 183, { align: 'center' });

  // Center: Date issued
  doc.setFontSize(9);
  doc.setTextColor(120, 120, 140);
  doc.text(`Issued on: ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}`, width / 2, 190, { align: 'center' });

  // Save
  doc.save(`DEVCLASH_Certificate_${registrationNumber}.pdf`);
}
