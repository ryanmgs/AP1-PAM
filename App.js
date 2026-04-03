import React from 'react';
import { Text, View, StyleSheet, Image, Linking, TouchableOpacity, ScrollView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// foto 
import MinhaFoto from './assets/perfil.jpg'; 

// tela de dados pessoais
function PersonalScreen() {
  return (
    <View style={[styles.container, { backgroundColor: '#A9A9A9' }]}>
      {}
      <Image 
        source={MinhaFoto} 
        style={styles.profileImg} 
      />
      <Text style={styles.name}>Ryan Luiz Bispo Santos</Text>
      
      <View style={styles.card}>
        <TouchableOpacity style={styles.infoRow} onPress={() => Linking.openURL('mailto:bisporyan957@gmail.com')}>
          <Ionicons name="mail" size={24} color="#0984e3" />
          <Text style={styles.infoText}>bisporyan957@gmail.com</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.infoRow} onPress={() => Linking.openURL('tel:5513988806739')}>
          <Ionicons name="call" size={24} color="#25D366" />
          <Text style={styles.infoText}>(55) 13 988806739</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.infoRow} onPress={() => Linking.openURL('https://instagram.com/Ryan_bispo9')}>
          <Ionicons name="logo-instagram" size={24} color="#C13584" />
          <Text style={styles.infoText}>@Ryan_bispo9</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// tela de vida profissional
function ProfessionalScreen() {
  return (
    <View style={[styles.container, { backgroundColor: '#A9A9A9' }]}>
    <ScrollView contentContainerStyle={[styles.container, { backgroundColor: '#A9A9A9' }]}>
      <Text style={styles.title}>Experiência & Tech Stack</Text>
      
      <View style={[styles.container, { backgroundColor: '#A9A9A9' }]}>
      <View style={styles.card}>
        <Text style={styles.label}>Programação:</Text>
        <View style={styles.badgeContainer}>
          <Text style={styles.badge}>PHP</Text>
          <Text style={styles.badge}>React Native</Text>
        </View>

        <Text style={[styles.label, { marginTop: 15 }]}>Ferramentas & Idiomas:</Text>
        <View style={styles.badgeContainer}>
          <Text style={styles.skillBadge}>Visual Studio</Text>
          <Text style={styles.skillBadge}>Excel</Text>
          <Text style={styles.skillBadge}>Canva</Text>
          <Text style={[styles.skillBadge, { backgroundColor: '#4CAF50', color: '#fff' }]}>Inglês Intermediário</Text>
        </View>
      </View>
      </View>
    </ScrollView>
    </View>
  );
}

// tela de vida acadêmica
function AcademicScreen() {
  return (
    <View style={[styles.container, { backgroundColor: '#A9A9A9' }]}>
      <Text style={styles.title}>Formação e Cursos</Text>
      
      <View style={styles.card}>
        <Text style={styles.academicTitle}>Etec</Text>
        <Text style={styles.academicInfo}>• 2° ano do Ensino Médio</Text>
        <Text style={styles.academicInfo}>• Técnico em Desenvolvimento de Sistemas</Text>
        
        <View style={styles.separator} />
        
        <Text style={styles.label}>Cursos Complementares:</Text>
        <View style={styles.infoRow}>
          <Ionicons name="language" size={20} color="#555" />
          <Text style={styles.academicInfo}> Curso de Inglês</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="flask" size={20} color="#555" />
          <Text style={styles.academicInfo}> Curso de Ciências</Text>
        </View>
      </View>
    </View>
  );
}

// navegação
const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === 'Pessoal') iconName = focused ? 'person' : 'person-outline';
            else if (route.name === 'Profissional') iconName = focused ? 'briefcase' : 'briefcase-outline';
            else if (route.name === 'Acadêmico') iconName = focused ? 'school' : 'school-outline';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#0984e3',
          headerTitleAlign: 'center',
          headerStyle: { backgroundColor: '#5D5A56' },
        })}
      >
        <Tab.Screen name="Pessoal" component={PersonalScreen} />
        <Tab.Screen name="Profissional" component={ProfessionalScreen} />
        <Tab.Screen name="Acadêmico" component={AcademicScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f8f9fa',
    alignItems: 'center',
    paddingTop: 30,
    paddingBottom: 20,
  },
  profileImg: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 4,
    borderColor: '#fff',
    marginBottom: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2d3436',
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0984e3',
    marginBottom: 15,
    textTransform: 'uppercase',
  },
  card: {
    backgroundColor: '#fff',
    width: '90%',
    padding: 20,
    borderRadius: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 16,
    marginLeft: 12,
    color: '#636e72',
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#2d3436',
    marginBottom: 10,
  },
  badgeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  badge: {
    backgroundColor: '#0984e3',
    color: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8,
    fontSize: 13,
    fontWeight: 'bold',
  },
  skillBadge: {
    backgroundColor: '#dfe6e9',
    color: '#2d3436',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8,
    fontSize: 13,
  },
  separator: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 15,
  },
  academicTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2d3436',
    marginBottom: 8,
  },
  academicInfo: {
    fontSize: 15,
    color: '#636e72',
    lineHeight: 24,
  },
});