import React from 'react';
import { Document, Page, Text, View, Image, StyleSheet, Font } from '@react-pdf/renderer';

// Register fonts (optional - for better typography)
// Font.register({
//   family: 'Roboto',
//   src: 'https://fonts.gstatic.com/s/roboto/v30/KFOmCnqEu92Fr1Mu4mxK.woff2'
// });

// Define styles
const styles = StyleSheet.create({
  page: {
    padding: 30,
    backgroundColor: '#FFFFFF',
    fontFamily: 'Helvetica',
  },
  
  // Header Section
  header: {
    marginBottom: 20,
    borderBottom: '3px solid #AE0508',
    paddingBottom: 15,
  },
  logoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  logo: {
    width: 120,
    height: 40,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#02294A',
    textAlign: 'center',
    marginBottom: 5,
  },
  subTitle: {
    fontSize: 18,
    color: '#AE0508',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  
  // Reference and Date
  refDateContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingTop: 10,
    borderTop: '1px solid #E5E7EB',
  },
  refText: {
    fontSize: 10,
    color: '#6B7280',
  },
  refValue: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#02294A',
  },
  
  // Truck Image
  imagesSection: {
    marginBottom: 15,
  },
  mainImageContainer: {
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  mainImage: {
    width: '100%',
    height: 200,
    objectFit: 'cover',
  },
  thumbnailsContainer: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'flex-start',
  },
  thumbnailWrapper: {
    width: '48%',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  thumbnail: {
    width: '100%',
    height: 100,
    objectFit: 'cover',
  },
  
  // Specifications Section
  section: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
    backgroundColor: '#02294A',
    padding: 8,
    marginBottom: 10,
  },
  sectionTitleRed: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
    backgroundColor: '#AE0508',
    padding: 8,
    marginBottom: 10,
  },
  
  // Specs Grid
  specsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  specItem: {
    width: '48%',
    flexDirection: 'row',
    marginBottom: 8,
    paddingBottom: 8,
    borderBottom: '1px solid #E5E7EB',
  },
  specLabel: {
    fontSize: 10,
    color: '#6B7280',
    width: '45%',
  },
  specValue: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#02294A',
    width: '55%',
  },
  
  // Footer
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 30,
    right: 30,
    borderTop: '2px solid #AE0508',
    paddingTop: 15,
  },
  footerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  contactInfo: {
    flex: 1,
  },
  contactTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#02294A',
    marginBottom: 5,
  },
  contactText: {
    fontSize: 9,
    color: '#6B7280',
    marginBottom: 3,
  },
  qrCode: {
    width: 80,
    height: 80,
  },
  
  // Status Badge
  statusBadge: {
    backgroundColor: '#10B981',
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
    padding: 5,
    textAlign: 'center',
    marginBottom: 10,
  },
  
  // Watermark
  watermark: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%) rotate(-45deg)',
    fontSize: 60,
    color: '#F3F4F6',
    opacity: 0.3,
    fontWeight: 'bold',
  },
});

interface TruckData {
  reference: string;
  marque: string;
  modele: string;
  titre: string;
  description?: string;
  annee: number;
  kilometrage: number;
  puissance: number;
  configuration: string;
  transmission: string;
  euro: string;
  type_cabine?: string;
  couleur?: string;
  images?: string[];
  caracteristiques?: any;
  qrCodeDataUrl?: string;
}

export const TruckFichePDF: React.FC<{ truck: TruckData }> = ({ truck }) => {
  const currentDate = new Date().toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Watermark */}
        <Text style={styles.watermark}>SECOND LEASE</Text>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#AE0508' }}>
              SECOND LEASE
            </Text>
            <Text style={{ fontSize: 10, color: '#6B7280' }}>
              www.secondlease.ma
            </Text>
          </View>
          
          <Text style={styles.headerTitle}>FICHE TECHNIQUE</Text>
          <Text style={styles.subTitle}>
            {truck.marque} {truck.modele} {truck.titre}
          </Text>
          
          <View style={styles.refDateContainer}>
            <View>
              <Text style={styles.refText}>Référence</Text>
              <Text style={styles.refValue}>{truck.reference}</Text>
            </View>
            <View>
              <Text style={styles.refText}>Date d'édition</Text>
              <Text style={styles.refValue}>{currentDate}</Text>
            </View>
          </View>
        </View>

        {/* Status Badge */}
        <Text style={styles.statusBadge}>✓ DISPONIBLE SUR STOCK</Text>

        {/* Truck Images - First 3 images */}
        {truck.images && truck.images.length > 0 && (
          <View style={styles.imagesSection}>
            {/* Main Image (First Image) */}
            <View style={styles.mainImageContainer}>
              <Image
                src={truck.images[0]}
                style={styles.mainImage}
              />
            </View>
            
            {/* Additional Images (2nd and 3rd if available) */}
            {truck.images.length > 1 && (
              <View style={styles.thumbnailsContainer}>
                {truck.images.slice(1, 3).map((image, index) => (
                  <View key={index} style={styles.thumbnailWrapper}>
                    <Image
                      src={image}
                      style={styles.thumbnail}
                    />
                  </View>
                ))}
              </View>
            )}
          </View>
        )}

        {/* Informations Générales */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>INFORMATIONS GÉNÉRALES</Text>
          <View style={styles.specsGrid}>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>Marque</Text>
              <Text style={styles.specValue}>{truck.marque}</Text>
            </View>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>Modèle</Text>
              <Text style={styles.specValue}>{truck.modele}</Text>
            </View>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>Année</Text>
              <Text style={styles.specValue}>{truck.annee}</Text>
            </View>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>Kilométrage</Text>
              <Text style={styles.specValue}>{truck.kilometrage.toLocaleString('fr-FR')} km</Text>
            </View>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>Configuration</Text>
              <Text style={styles.specValue}>{truck.configuration}</Text>
            </View>
            {truck.type_cabine && (
              <View style={styles.specItem}>
                <Text style={styles.specLabel}>Type de cabine</Text>
                <Text style={styles.specValue}>{truck.type_cabine}</Text>
              </View>
            )}
            {truck.couleur && (
              <View style={styles.specItem}>
                <Text style={styles.specLabel}>Couleur</Text>
                <Text style={styles.specValue}>{truck.couleur}</Text>
              </View>
            )}
          </View>
        </View>

        {/* Moteur */}
        <View style={styles.section}>
          <Text style={styles.sectionTitleRed}>MOTEUR</Text>
          <View style={styles.specsGrid}>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>Puissance</Text>
              <Text style={styles.specValue}>{truck.puissance} HP</Text>
            </View>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>Norme Euro</Text>
              <Text style={styles.specValue}>{truck.euro}</Text>
            </View>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>Type de carburant</Text>
              <Text style={styles.specValue}>Diesel</Text>
            </View>
          </View>
        </View>

        {/* Transmission */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>TRANSMISSION</Text>
          <View style={styles.specsGrid}>
            <View style={styles.specItem}>
              <Text style={styles.specLabel}>Type</Text>
              <Text style={styles.specValue}>{truck.transmission}</Text>
            </View>
          </View>
        </View>

        {/* Description */}
        {truck.description && (
          <View style={styles.section}>
            <Text style={styles.sectionTitleRed}>DESCRIPTION</Text>
            <Text style={{ fontSize: 10, color: '#374151', lineHeight: 1.5 }}>
              {truck.description}
            </Text>
          </View>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.footerContent}>
            <View style={styles.contactInfo}>
              <Text style={styles.contactTitle}>SECOND LEASE</Text>
              <Text style={styles.contactText}>📞 +22 555 555 555</Text>
              <Text style={styles.contactText}>✉️ contact@secondlease.ma</Text>
              <Text style={styles.contactText}>🌐 www.secondlease.ma</Text>
              <Text style={styles.contactText}>📍 Tanger • Kénitra • Nador</Text>
            </View>
            <View>
              <Text style={{ fontSize: 8, color: '#9CA3AF', textAlign: 'right' }}>
                Scannez pour voir en ligne
              </Text>
              {truck.qrCodeDataUrl ? (
                <Image
                  src={truck.qrCodeDataUrl}
                  style={styles.qrCode}
                />
              ) : (
                <View style={{
                  width: 80,
                  height: 80,
                  backgroundColor: '#F3F4F6',
                  marginTop: 5,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                  <Text style={{ fontSize: 8, color: '#9CA3AF' }}>QR Code</Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
};

export default TruckFichePDF;
