import React, {useState} from 'react';
import {StyleSheet, Text, View, ScrollView, TouchableOpacity, Linking} from 'react-native'

   


export default function impact() {
    const[showWaterImpact, setShowWaterImpact] = useState(false);
    const[showAirImpact, setShowAirImpact] = useState(false);
    const[showChemicalImpact, setShowChemicalImpact] = useState(false);
    const[showSolidImpact, setShowSolidImpact] = useState(false);
    const[showNoiseImpact, setShowNoiseImpact] = useState(false);
    const[showThermalImpact, setShowThermalImpact] = useState(false);



    return(
        <ScrollView style={styles.container}>
            <Text style={styles.heading}>Green Impact</Text>

            <View style={styles.section}>
                <Text style={styles.subheading}>Business Type: <Text style={styles.underline}>Textile Manufacturing</Text></Text>
            </View>

            {/* Water Impact */}

            <View style={styles.cont}>
                <TouchableOpacity style={styles.button} onPress={() => setShowWaterImpact(!showWaterImpact)}>
                    <Text style={styles.buttonText}>Water Impact</Text>
                </TouchableOpacity>
            {showWaterImpact && (
            <>
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>How It Affects Enviornment</Text>
                <Text style={styles.bullet}>• Heavy water usage for dyeing and washing processes</Text>
                <Text style={styles.bullet}>• Release of untreated wastewater into rivers</Text>
                <Text style={styles.bullet}>• Presence of toxic dyes, salts, and heavy metals</Text>
                <Text style={styles.bullet}>• Harms aquatic life and affects human health</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitleBlue}>Smart Ways to Reduce Water Pollution</Text>

                <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}>1. Install an <Text style={styles.green}>Effluent Treatment Plant (ETP)</Text></Text>
                    <Text style={styles.tipDetail}>Use sedimentation, biological treatment, and RO/UV filters to treat wastewater.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}>2. Use <Text style={styles.green}>Low Liquor Ratio Machines</Text></Text>
                    <Text style={styles.tipDetail}>Switch to machines with 1:4 ratio to save up to 60% water.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}>3. Switch to <Text style={styles.green}>Eco-Friendly Dyes & Enzymes</Text></Text>
                    <Text style={styles.tipDetail}>Use reactive dyes with low salt and enzymatic scouring instead of caustic soda.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}> 4. <Text style={styles.green}>Recycle Water</Text></Text>
                    <Text style={styles.tipDetail}>Reuse treated water in cleaning, cooling, and initial washing.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}> 5. Harvest <Text style={styles.green}>Rainwater</Text></Text>
                    <Text style={styles.tipDetail}>Collect rainwater for non-potable uses such as cleaning and dyeing pre-wash.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}> 6. Train Workers to Prevent Spillage</Text>
                    <Text style={styles.tipDetail}>Educate staff on handling chemicals and preventing leaks</Text>
                </View>

               <View style={styles.footerNote}>
                    <TouchableOpacity onPress={() => Linking.openURL('https://cpcb.nic.in/uploads/Industry-Specific-Standards/Charter-Water-Recycling-Textile-Units-2003.pdf')}>
                      <Text style={styles.footerLink}>📄 Source (PDF)</Text>
                    </TouchableOpacity>
                </View>
            </View>
            </>
             )}
            </View>

            {/* Air Impact */}

            <View style={styles.cont}>
                <TouchableOpacity style={styles.button} onPress={() => setShowAirImpact(!showAirImpact)}>
                    <Text style={styles.buttonText}>Air Impact</Text>
                </TouchableOpacity>
            {showAirImpact && (
            <>
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>How It Affects Enviornment</Text>
                <Text style={styles.bullet}>• Heavy water usage for dyeing and washing processes</Text>
                <Text style={styles.bullet}>• Release of untreated wastewater into rivers</Text>
                <Text style={styles.bullet}>• Presence of toxic dyes, salts, and heavy metals</Text>
                <Text style={styles.bullet}>• Harms aquatic life and affects human health</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitleBlue}>Smart Ways to Reduce Water Pollution</Text>

                <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}>1. Install an <Text style={styles.green}>Effluent Treatment Plant (ETP)</Text></Text>
                    <Text style={styles.tipDetail}>Use sedimentation, biological treatment, and RO/UV filters to treat wastewater.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}>2. Use <Text style={styles.green}>Low Liquor Ratio Machines</Text></Text>
                    <Text style={styles.tipDetail}>Switch to machines with 1:4 ratio to save up to 60% water.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}>3. Switch to <Text style={styles.green}>Eco-Friendly Dyes & Enzymes</Text></Text>
                    <Text style={styles.tipDetail}>Use reactive dyes with low salt and enzymatic scouring instead of caustic soda.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}> 4. <Text style={styles.green}>Recycle Water</Text></Text>
                    <Text style={styles.tipDetail}>Reuse treated water in cleaning, cooling, and initial washing.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}> 5. Harvest <Text style={styles.green}>Rainwater</Text></Text>
                    <Text style={styles.tipDetail}>Collect rainwater for non-potable uses such as cleaning and dyeing pre-wash.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}> 6. Train Workers to Prevent Spillage</Text>
                    <Text style={styles.tipDetail}>Educate staff on handling chemicals and preventing leaks</Text>
                </View>

               <View style={styles.footerNote}>
                    <TouchableOpacity onPress={() => Linking.openURL('https://cpcb.nic.in/uploads/Industry-Specific-Standards/Charter-Water-Recycling-Textile-Units-2003.pdf')}>
                      <Text style={styles.footerLink}>📄 Source (PDF)</Text>
                    </TouchableOpacity>
                </View>
            </View>
            </>
             )}
            </View>

            {/* Chemical Impact */}

            <View style={styles.cont}>
                <TouchableOpacity style={styles.button} onPress={() => setShowChemicalImpact(!showChemicalImpact)}>
                    <Text style={styles.buttonText}>Chemical Impact</Text>
                </TouchableOpacity>
            {showChemicalImpact && (
            <>
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>How It Affects Enviornment</Text>
                <Text style={styles.bullet}>• Heavy water usage for dyeing and washing processes</Text>
                <Text style={styles.bullet}>• Release of untreated wastewater into rivers</Text>
                <Text style={styles.bullet}>• Presence of toxic dyes, salts, and heavy metals</Text>
                <Text style={styles.bullet}>• Harms aquatic life and affects human health</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitleBlue}>Smart Ways to Reduce Water Pollution</Text>

                <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}>1. Install an <Text style={styles.green}>Effluent Treatment Plant (ETP)</Text></Text>
                    <Text style={styles.tipDetail}>Use sedimentation, biological treatment, and RO/UV filters to treat wastewater.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}>2. Use <Text style={styles.green}>Low Liquor Ratio Machines</Text></Text>
                    <Text style={styles.tipDetail}>Switch to machines with 1:4 ratio to save up to 60% water.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}>3. Switch to <Text style={styles.green}>Eco-Friendly Dyes & Enzymes</Text></Text>
                    <Text style={styles.tipDetail}>Use reactive dyes with low salt and enzymatic scouring instead of caustic soda.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}> 4. <Text style={styles.green}>Recycle Water</Text></Text>
                    <Text style={styles.tipDetail}>Reuse treated water in cleaning, cooling, and initial washing.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}> 5. Harvest <Text style={styles.green}>Rainwater</Text></Text>
                    <Text style={styles.tipDetail}>Collect rainwater for non-potable uses such as cleaning and dyeing pre-wash.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}> 6. Train Workers to Prevent Spillage</Text>
                    <Text style={styles.tipDetail}>Educate staff on handling chemicals and preventing leaks</Text>
                </View>

               <View style={styles.footerNote}>
                    <TouchableOpacity onPress={() => Linking.openURL('https://cpcb.nic.in/uploads/Industry-Specific-Standards/Charter-Water-Recycling-Textile-Units-2003.pdf')}>
                      <Text style={styles.footerLink}>📄 Source (PDF)</Text>
                    </TouchableOpacity>
                </View>
            </View>
            </>
             )}
            </View>

            {/* Solid Waste Impact */}

            <View style={styles.cont}>
                <TouchableOpacity style={styles.button} onPress={() => setShowSolidImpact(!showSolidImpact)}>
                    <Text style={styles.buttonText}>Solid Waste Impact</Text>
                </TouchableOpacity>
            {showSolidImpact && (
            <>
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>How It Affects Enviornment</Text>
                <Text style={styles.bullet}>• Heavy water usage for dyeing and washing processes</Text>
                <Text style={styles.bullet}>• Release of untreated wastewater into rivers</Text>
                <Text style={styles.bullet}>• Presence of toxic dyes, salts, and heavy metals</Text>
                <Text style={styles.bullet}>• Harms aquatic life and affects human health</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitleBlue}>Smart Ways to Reduce Water Pollution</Text>

                <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}>1. Install an <Text style={styles.green}>Effluent Treatment Plant (ETP)</Text></Text>
                    <Text style={styles.tipDetail}>Use sedimentation, biological treatment, and RO/UV filters to treat wastewater.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}>2. Use <Text style={styles.green}>Low Liquor Ratio Machines</Text></Text>
                    <Text style={styles.tipDetail}>Switch to machines with 1:4 ratio to save up to 60% water.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}>3. Switch to <Text style={styles.green}>Eco-Friendly Dyes & Enzymes</Text></Text>
                    <Text style={styles.tipDetail}>Use reactive dyes with low salt and enzymatic scouring instead of caustic soda.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}> 4. <Text style={styles.green}>Recycle Water</Text></Text>
                    <Text style={styles.tipDetail}>Reuse treated water in cleaning, cooling, and initial washing.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}> 5. Harvest <Text style={styles.green}>Rainwater</Text></Text>
                    <Text style={styles.tipDetail}>Collect rainwater for non-potable uses such as cleaning and dyeing pre-wash.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}> 6. Train Workers to Prevent Spillage</Text>
                    <Text style={styles.tipDetail}>Educate staff on handling chemicals and preventing leaks</Text>
                </View>

               <View style={styles.footerNote}>
                    <TouchableOpacity onPress={() => Linking.openURL('https://cpcb.nic.in/uploads/Industry-Specific-Standards/Charter-Water-Recycling-Textile-Units-2003.pdf')}>
                      <Text style={styles.footerLink}>📄 Source (PDF)</Text>
                    </TouchableOpacity>
                </View>
            </View>
            </>
             )}
            </View>

            {/* Noise Impact */}

            <View style={styles.cont}>
                <TouchableOpacity style={styles.button} onPress={() => setShowNoiseImpact(!showNoiseImpact)}>
                    <Text style={styles.buttonText}>Noise Impact</Text>
                </TouchableOpacity>
            {showNoiseImpact && (
            <>
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>How It Affects Enviornment</Text>
                <Text style={styles.bullet}>• Heavy water usage for dyeing and washing processes</Text>
                <Text style={styles.bullet}>• Release of untreated wastewater into rivers</Text>
                <Text style={styles.bullet}>• Presence of toxic dyes, salts, and heavy metals</Text>
                <Text style={styles.bullet}>• Harms aquatic life and affects human health</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitleBlue}>Smart Ways to Reduce Water Pollution</Text>

                <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}>1. Install an <Text style={styles.green}>Effluent Treatment Plant (ETP)</Text></Text>
                    <Text style={styles.tipDetail}>Use sedimentation, biological treatment, and RO/UV filters to treat wastewater.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}>2. Use <Text style={styles.green}>Low Liquor Ratio Machines</Text></Text>
                    <Text style={styles.tipDetail}>Switch to machines with 1:4 ratio to save up to 60% water.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}>3. Switch to <Text style={styles.green}>Eco-Friendly Dyes & Enzymes</Text></Text>
                    <Text style={styles.tipDetail}>Use reactive dyes with low salt and enzymatic scouring instead of caustic soda.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}> 4. <Text style={styles.green}>Recycle Water</Text></Text>
                    <Text style={styles.tipDetail}>Reuse treated water in cleaning, cooling, and initial washing.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}> 5. Harvest <Text style={styles.green}>Rainwater</Text></Text>
                    <Text style={styles.tipDetail}>Collect rainwater for non-potable uses such as cleaning and dyeing pre-wash.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}> 6. Train Workers to Prevent Spillage</Text>
                    <Text style={styles.tipDetail}>Educate staff on handling chemicals and preventing leaks</Text>
                </View>

               <View style={styles.footerNote}>
                    <TouchableOpacity onPress={() => Linking.openURL('https://cpcb.nic.in/uploads/Industry-Specific-Standards/Charter-Water-Recycling-Textile-Units-2003.pdf')}>
                      <Text style={styles.footerLink}>📄 Source (PDF)</Text>
                    </TouchableOpacity>
                </View>
            </View>
            </>
             )}
            </View>

            {/* Thermal Impact */}

            <View style={styles.cont}>
                <TouchableOpacity style={styles.button} onPress={() => setShowThermalImpact(!showThermalImpact)}>
                    <Text style={styles.buttonText}>Thermal Impact</Text>
                </TouchableOpacity>
            {showThermalImpact && (
            <>
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>How It Affects Enviornment</Text>
                <Text style={styles.bullet}>• Heavy water usage for dyeing and washing processes</Text>
                <Text style={styles.bullet}>• Release of untreated wastewater into rivers</Text>
                <Text style={styles.bullet}>• Presence of toxic dyes, salts, and heavy metals</Text>
                <Text style={styles.bullet}>• Harms aquatic life and affects human health</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitleBlue}>Smart Ways to Reduce Water Pollution</Text>

                <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}>1. Install an <Text style={styles.green}>Effluent Treatment Plant (ETP)</Text></Text>
                    <Text style={styles.tipDetail}>Use sedimentation, biological treatment, and RO/UV filters to treat wastewater.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}>2. Use <Text style={styles.green}>Low Liquor Ratio Machines</Text></Text>
                    <Text style={styles.tipDetail}>Switch to machines with 1:4 ratio to save up to 60% water.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}>3. Switch to <Text style={styles.green}>Eco-Friendly Dyes & Enzymes</Text></Text>
                    <Text style={styles.tipDetail}>Use reactive dyes with low salt and enzymatic scouring instead of caustic soda.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}> 4. <Text style={styles.green}>Recycle Water</Text></Text>
                    <Text style={styles.tipDetail}>Reuse treated water in cleaning, cooling, and initial washing.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}> 5. Harvest <Text style={styles.green}>Rainwater</Text></Text>
                    <Text style={styles.tipDetail}>Collect rainwater for non-potable uses such as cleaning and dyeing pre-wash.</Text>
                </View>

                 <View style={styles.tipBlock}>
                    <Text style={styles.tipTitle}> 6. Train Workers to Prevent Spillage</Text>
                    <Text style={styles.tipDetail}>Educate staff on handling chemicals and preventing leaks</Text>
                </View>

               <View style={styles.footerNote}>
                    <TouchableOpacity onPress={() => Linking.openURL('https://cpcb.nic.in/uploads/Industry-Specific-Standards/Charter-Water-Recycling-Textile-Units-2003.pdf')}>
                      <Text style={styles.footerLink}>📄 Source (PDF)</Text>
                    </TouchableOpacity>
                </View>
            </View>
            </>
             )}
            </View>

            <View style={styles.end}>
                <Text style={styles.verify}>Verified From</Text>
                <TouchableOpacity onPress={() => Linking.openURL('')}>
                    <Text style={styles.Link}>Central Pollution Control Board</Text>
                </TouchableOpacity>
            </View>

        </ScrollView>
    )
}

const styles = StyleSheet.create({
  container: {
    maxWidth: 700,
    marginHorizontal: 'auto',
    padding: 20,
    backgroundColor: '#0C0C0C',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    flex: 1,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#047857',
  },
  section: {
    marginBottom: 24,
  },
  subheading: {
    fontSize: 22,
    fontWeight: '600',
    color: '#1F2937',
  },
  underline: {
    textDecorationLine: 'underline',
  },
  inlineBlack: {
    color: '#000',
  },
  cont: {
    padding: 12,
  },
  button: {
    backgroundColor: '#333434ff',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginBottom: 10,
    minWidth: 300,
    alignItems: 'center',
    alignSelf: 'center',
  },
  buttonText: { 
    color: '#fff',
    textAlign: 'center', 
    fontWeight: 'bold',
    fontSize: 18,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#9f5757ff',
    marginBottom: 8,
  },
  sectionTitleBlue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#48639cff',
    marginBottom: 8,
  },
  bullet: {
    color: '#374151',
    marginLeft: 16,
    marginBottom: 4,
  },
  tipBlock: {
    marginBottom: 12,
  },
  tipTitle: {
    fontWeight: '600',
  },
  tipDetail: {
    marginLeft: 12,
    color: '#4B5563',
  },
  green: {
    color: '#047857',
  },
//   footerNote: {
//     marginTop: 12,
//   },
//   footerText: {
//     fontSize: 12,
//     color: '#6B7280',
//   },

footerNote: {
  marginTop: 20,
  alignItems: 'center',
},
footerLink: {
  color: '#1a73e8',
  fontSize: 14,
  textDecorationLine: 'underline',
  fontWeight: '600',
},
end: {
    alignItems: 'center',
    marginTop: 20,
},
verify: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'green',
    marginBottom: 8,
},
Link: {
    fontSize: 16,
    color: '#007BFF',
    textDecorationLine: 'underline',
},
});