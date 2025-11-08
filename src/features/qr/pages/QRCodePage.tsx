import React, { useEffect, useRef, useState } from 'react';
import { Download, Printer, Mail, User, QrCode as QrCodeIcon, Shield } from 'lucide-react';
import { Navigation, PageHeader, MinecraftLoader, Button, Badge } from '@shared/components';
import { useAuthStore } from '@store/authStore';
import QRCode from 'qrcode';
import toast from 'react-hot-toast';
import './QRCodePage.scss';

const QRCodePage: React.FC = () => {
  const user = useAuthStore((state) => state.user);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  // Generate QR code when user data is available
  useEffect(() => {
    if (user?.qr_id && canvasRef.current) {
      // Use larger size for better quality when downloading/printing
      const qrSize = window.innerWidth < 768 ? 220 : 280;
      
      QRCode.toCanvas(
        canvasRef.current,
        user.qr_id,
        {
          width: qrSize,
          margin: 2,
          color: {
            dark: '#000000',
            light: '#FFFFFF',
          },
          errorCorrectionLevel: 'H', // High error correction for better readability
        },
        (error) => {
          if (error) {
            console.error('Error generating QR code:', error);
            toast.error('Failed to generate QR code');
          } else {
            // Convert canvas to data URL for download/print
            setQrDataUrl(canvasRef.current!.toDataURL('image/png'));
          }
        }
      );
    }
  }, [user?.qr_id]);

  const handleDownload = () => {
    if (qrDataUrl && user) {
      const link = document.createElement('a');
      link.href = qrDataUrl;
      link.download = `${user.name}-qr-code.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success('QR Code downloaded!');
    }
  };

  const handlePrint = () => {
    if (qrDataUrl && user) {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>QR Code - ${user.name}</title>
              <style>
                body {
                  display: flex;
                  flex-direction: column;
                  align-items: center;
                  justify-content: center;
                  min-height: 100vh;
                  margin: 0;
                  font-family: Arial, sans-serif;
                }
                img {
                  max-width: 400px;
                  height: auto;
                }
                .info {
                  text-align: center;
                  margin-top: 20px;
                }
                h1 { margin: 10px 0; }
                p { margin: 5px 0; color: #666; }
              </style>
            </head>
            <body>
              <img src="${qrDataUrl}" alt="QR Code" />
              <div class="info">
                <h1>${user.name}</h1>
                <p>QR ID: ${user.qr_id}</p>
                <p>Microbots 2025 Event</p>
              </div>
            </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.print();
        toast.success('Print dialog opened!');
      }
    }
  };

  if (!user) {
    return (
      <div className="qr-page">
        <Navigation />
        <div className="container">
          <MinecraftLoader text="Loading profile..." />
        </div>
      </div>
    );
  }

  return (
    <div className="qr-page">
      <Navigation />

      <div className="container">
        <PageHeader
          title="My QR Code"
          subtitle="Your unique identifier for event participation"
          icon="📱"
        />

        <div className="qr-content">
          {/* Main QR Card */}
          <div className="qr-main-card minecraft-section">
            <div className="qr-display">
              <div className="qr-frame">
                {user?.qr_id ? (
                  <>
                    <div className="qr-glow"></div>
                    <canvas
                      ref={canvasRef}
                      className="qr-image"
                    />
                  </>
                ) : (
                  <div className="qr-placeholder">
                    <QrCodeIcon size={64} />
                    <p>QR Code not available</p>
                  </div>
                )}
              </div>
              
              <div className="qr-id-badge">
                <Shield size={20} />
                <span className="pixel-text">{user.qr_id}</span>
              </div>
            </div>

            {/* Action Buttons */}
            {qrDataUrl && (
              <div className="qr-actions">
                <Button
                  variant="primary"
                  fullWidth
                  onClick={handleDownload}
                >
                  <Download size={20} />
                  <span>Download</span>
                </Button>
                
                <Button
                  variant="secondary"
                  fullWidth
                  onClick={handlePrint}
                >
                  <Printer size={20} />
                  <span>Print</span>
                </Button>
              </div>
            )}
          </div>

          {/* User Info Section */}
          <div className="qr-info-section">
            <h3 className="section-title pixel-text">Profile Information</h3>
            
            <div className="info-grid">
              <div className="info-card">
                <div className="info-icon">
                  <User size={24} />
                </div>
                <div className="info-content">
                  <span className="info-label">Name</span>
                  <span className="info-value">{user.name}</span>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon">
                  <Mail size={24} />
                </div>
                <div className="info-content">
                  <span className="info-label">Email</span>
                  <span className="info-value">{user.email}</span>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon">
                  <QrCodeIcon size={24} />
                </div>
                <div className="info-content">
                  <span className="info-label">QR ID</span>
                  <span className="info-value">{user.qr_id}</span>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon">
                  <Shield size={24} />
                </div>
                <div className="info-content">
                  <span className="info-label">Status</span>
                  <Badge variant="success" text="Active" icon="✅" />
                </div>
              </div>
            </div>
          </div>

          {/* Usage Instructions */}
          <div className="qr-instructions minecraft-section">
            <h3 className="pixel-text">How to Use Your QR Code</h3>
            <div className="instructions-grid">
              <div className="instruction-item">
                <div className="instruction-number">1</div>
                <div className="instruction-content">
                  <h4>Show at Check-in</h4>
                  <p>Present your QR code at event registration</p>
                </div>
              </div>
              
              <div className="instruction-item">
                <div className="instruction-number">2</div>
                <div className="instruction-content">
                  <h4>Game Stations</h4>
                  <p>Scan at each game station to record results</p>
                </div>
              </div>
              
              <div className="instruction-item">
                <div className="instruction-number">3</div>
                <div className="instruction-content">
                  <h4>Keep it Safe</h4>
                  <p>Download or print for backup access</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRCodePage;
