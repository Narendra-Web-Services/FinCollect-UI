import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, View } from 'react-native';

import {
  AuthResponse,
  Customer,
  CustomerDetail,
  CustomerPayload,
  DashboardResponse,
  PaymentType,
  UserRole,
  Village,
  createCustomer,
  createVillage,
  deleteCustomer,
  deleteVillage,
  fetchCustomerDetail,
  fetchDashboard,
  fetchVillageCustomers,
  fetchVillages,
  login,
  register,
  updateCustomer,
  updateVillage,
} from './src/api';
import { CustomerDetailScreen } from './src/screens/CustomerDetailScreen';
import { CustomerEditorScreen } from './src/screens/CustomerEditorScreen';
import { DashboardScreen } from './src/screens/DashboardScreen';
import { LoginScreen } from './src/screens/LoginScreen';
import { RegisterScreen } from './src/screens/RegisterScreen';
import { SubscriptionScreen } from './src/screens/SubscriptionScreen';
import { VillageEditorScreen } from './src/screens/VillageEditorScreen';
import { VillageCustomersScreen } from './src/screens/VillageCustomersScreen';
import { VillagesScreen } from './src/screens/VillagesScreen';

type AuthMode = 'login' | 'register';

function buildUserId(fullName: string, email: string): string {
  const base = (fullName || email)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  const seed = base.length >= 3 ? base : 'user';
  return `${seed}-${Date.now().toString().slice(-6)}`;
}

function emptyCustomerForm(): CustomerPayload {
  return {
    full_name: '',
    address: '',
    amount_lent: 0,
    payment_type: 'weekly',
    installment_amount: 0,
    installment_count: 0,
    phone_number: '',
    image_url: null,
    aadhar_number: '',
    aadhar_image_url: null,
  };
}

export default function App() {
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [identifier, setIdentifier] = useState('admin@example.com');
  const [password, setPassword] = useState('Password@123');
  const [registerFullName, setRegisterFullName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPhoneNumber, setRegisterPhoneNumber] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerRole, setRegisterRole] = useState<UserRole>('customer');
  const [session, setSession] = useState<AuthResponse | null>(null);
  const [dashboard, setDashboard] = useState<DashboardResponse | null>(null);
  const [villages, setVillages] = useState<Village[]>([]);
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [selectedDayScreen, setSelectedDayScreen] = useState<string | null>(null);
  const [villageName, setVillageName] = useState('');
  const [editingVillageId, setEditingVillageId] = useState<string | null>(null);
  const [showVillageEditor, setShowVillageEditor] = useState(false);
  const [selectedVillage, setSelectedVillage] = useState<Village | null>(null);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [customerForm, setCustomerForm] = useState<CustomerPayload>(emptyCustomerForm());
  const [editingCustomerId, setEditingCustomerId] = useState<string | null>(null);
  const [showCustomerEditor, setShowCustomerEditor] = useState(false);
  const [selectedCustomerDetail, setSelectedCustomerDetail] = useState<CustomerDetail | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const token = session?.access_token ?? '';

  const loadFinanceHome = async (accessToken: string) => {
    const [dashboardResult, villagesResult] = await Promise.all([
      fetchDashboard(accessToken),
      fetchVillages(accessToken),
    ]);

    setDashboard(dashboardResult);
    setVillages(villagesResult);
    setSelectedDay(dashboardResult.daily_cards[0]?.day ?? 'Monday');
    setSelectedDayScreen(null);
  };

  const handleLogin = async () => {
    const trimmedIdentifier = identifier.trim();
    if (!trimmedIdentifier || !password.trim()) {
      setErrorMessage('Enter your email or phone number and password.');
      return;
    }

    setSubmitting(true);
    setErrorMessage('');

    try {
      const authResult = await login(trimmedIdentifier, password);
      setSession(authResult);
      if (authResult.user.has_subscription) {
        await loadFinanceHome(authResult.access_token);
      } else {
        setDashboard(null);
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to sign in.');
      setSession(null);
      setDashboard(null);
      setVillages([]);
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegister = async () => {
    const fullName = registerFullName.trim();
    const email = registerEmail.trim().toLowerCase();
    const phoneNumber = registerPhoneNumber.trim();
    const nextPassword = registerPassword.trim();

    if (!fullName || !email || !phoneNumber || !nextPassword) {
      setErrorMessage('Complete all fields to create your account.');
      return;
    }

    setSubmitting(true);
    setErrorMessage('');

    try {
      const authResult = await register({
        user_id: buildUserId(fullName, email),
        full_name: fullName,
        email,
        phone_number: phoneNumber,
        password: nextPassword,
        role: registerRole,
      });
      setSession(authResult);
      if (authResult.user.has_subscription) {
        await loadFinanceHome(authResult.access_token);
      } else {
        setDashboard(null);
      }
      setIdentifier(email);
      setPassword(nextPassword);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to create your account.');
      setSession(null);
      setDashboard(null);
      setVillages([]);
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = () => {
    setSession(null);
    setDashboard(null);
    setVillages([]);
    setSelectedVillage(null);
    setCustomers([]);
    setSelectedCustomerDetail(null);
    setSelectedDayScreen(null);
    setEditingVillageId(null);
    setShowVillageEditor(false);
    setEditingCustomerId(null);
    setShowCustomerEditor(false);
    setVillageName('');
    setCustomerForm(emptyCustomerForm());
    setErrorMessage('');
  };

  const showLogin = () => {
    setAuthMode('login');
    setErrorMessage('');
  };

  const showRegister = () => {
    setAuthMode('register');
    setErrorMessage('');
  };

  const handleSubmitVillage = async () => {
    if (!token || !villageName.trim()) {
      setErrorMessage('Enter a village name.');
      return;
    }

    setSubmitting(true);
    setErrorMessage('');
    try {
      if (editingVillageId) {
        const updated = await updateVillage(token, editingVillageId, { name: villageName.trim(), day: selectedDay });
        setVillages((current) => current.map((item) => (item.id === updated.id ? updated : item)));
      } else {
        const created = await createVillage(token, { name: villageName.trim(), day: selectedDay });
        setVillages((current) => [created, ...current]);
      }
      setVillageName('');
      setEditingVillageId(null);
      setShowVillageEditor(false);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to save village.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteVillage = async (village: Village) => {
    if (!token) {
      return;
    }
    setSubmitting(true);
    setErrorMessage('');
    try {
      await deleteVillage(token, village.id);
      setVillages((current) => current.filter((item) => item.id !== village.id));
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to delete village.');
    } finally {
      setSubmitting(false);
    }
  };

  const openVillage = async (village: Village) => {
    if (!token) {
      return;
    }
    setSubmitting(true);
    setErrorMessage('');
    try {
      const result = await fetchVillageCustomers(token, village.id);
      setSelectedVillage(village);
      setCustomers(result);
      setEditingCustomerId(null);
      setCustomerForm(emptyCustomerForm());
      setShowCustomerEditor(false);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to load customers.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmitCustomer = async () => {
    if (!token || !selectedVillage) {
      return;
    }

    setSubmitting(true);
    setErrorMessage('');
    try {
      if (editingCustomerId) {
        const updated = await updateCustomer(token, editingCustomerId, customerForm);
        setCustomers((current) => current.map((item) => (item.id === updated.id ? updated : item)));
      } else {
        const created = await createCustomer(token, selectedVillage.id, customerForm);
        setCustomers((current) => [created, ...current]);
        setVillages((current) => current.map((item) => (item.id === selectedVillage.id ? { ...item, customer_count: item.customer_count + 1 } : item)));
      }
      setEditingCustomerId(null);
      setCustomerForm(emptyCustomerForm());
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to save customer.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteCustomer = async (customer: Customer) => {
    if (!token || !selectedVillage) {
      return;
    }
    setSubmitting(true);
    setErrorMessage('');
    try {
      await deleteCustomer(token, customer.id);
      setCustomers((current) => current.filter((item) => item.id !== customer.id));
      setVillages((current) => current.map((item) => (item.id === selectedVillage.id ? { ...item, customer_count: Math.max(0, item.customer_count - 1) } : item)));
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to delete customer.');
    } finally {
      setSubmitting(false);
    }
  };

  const openCustomer = async (customer: Customer) => {
    if (!token) {
      return;
    }
    setSubmitting(true);
    setErrorMessage('');
    try {
      const detail = await fetchCustomerDetail(token, customer.id);
      setSelectedCustomerDetail(detail);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to load customer detail.');
    } finally {
      setSubmitting(false);
    }
  };

  const visibleVillages = villages.filter((village) => village.day === selectedDay);

  const renderAuthenticatedView = () => {
    if (!session) {
      return null;
    }

    if (!session.user.has_subscription) {
      return <SubscriptionScreen onLogout={handleLogout} session={session} />;
    }

    if (selectedCustomerDetail) {
      return (
        <CustomerDetailScreen
          detail={selectedCustomerDetail}
          onBack={() => setSelectedCustomerDetail(null)}
          onEdit={() => {
            setEditingCustomerId(selectedCustomerDetail.customer.id);
            setCustomerForm({
              full_name: selectedCustomerDetail.customer.full_name,
              address: selectedCustomerDetail.customer.address,
              amount_lent: selectedCustomerDetail.customer.amount_lent,
              payment_type: selectedCustomerDetail.customer.payment_type,
              installment_amount: selectedCustomerDetail.customer.installment_amount,
              installment_count: selectedCustomerDetail.customer.installment_count,
              phone_number: selectedCustomerDetail.customer.phone_number,
              image_url: selectedCustomerDetail.customer.image_url,
              aadhar_number: selectedCustomerDetail.customer.aadhar_number,
              aadhar_image_url: selectedCustomerDetail.customer.aadhar_image_url,
            });
            setShowCustomerEditor(true);
            setSelectedCustomerDetail(null);
          }}
          onDelete={async () => {
            await handleDeleteCustomer(selectedCustomerDetail.customer);
            setSelectedCustomerDetail(null);
          }}
        />
      );
    }

    if (selectedVillage) {
      if (showCustomerEditor) {
        return (
          <CustomerEditorScreen
            village={selectedVillage}
            title={editingCustomerId ? 'Edit customer details' : 'Add customer'}
            form={customerForm}
            busy={submitting}
            onBack={() => {
              setShowCustomerEditor(false);
              setEditingCustomerId(null);
              setCustomerForm(emptyCustomerForm());
            }}
            onChangeForm={(field, value) => setCustomerForm((current) => ({ ...current, [field]: value }))}
            onSave={handleSubmitCustomer}
          />
        );
      }

      return (
        <VillageCustomersScreen
          village={selectedVillage}
          customers={customers}
          onBack={() => {
            setSelectedVillage(null);
            setCustomers([]);
            setEditingCustomerId(null);
            setShowCustomerEditor(false);
            setCustomerForm(emptyCustomerForm());
          }}
          onOpenCustomer={openCustomer}
          onEditCustomer={(customer) => {
            setEditingCustomerId(customer.id);
            setCustomerForm({
              full_name: customer.full_name,
              address: customer.address,
              amount_lent: customer.amount_lent,
              payment_type: customer.payment_type,
              installment_amount: customer.installment_amount,
              installment_count: customer.installment_count,
              phone_number: customer.phone_number,
              image_url: customer.image_url,
              aadhar_number: customer.aadhar_number,
              aadhar_image_url: customer.aadhar_image_url,
            });
            setShowCustomerEditor(true);
          }}
          onDeleteCustomer={handleDeleteCustomer}
          onAddCustomer={() => {
            setEditingCustomerId(null);
            setCustomerForm(emptyCustomerForm());
            setShowCustomerEditor(true);
          }}
        />
      );
    }

    if (selectedDayScreen && dashboard) {
      if (showVillageEditor) {
        return (
          <VillageEditorScreen
            title={editingVillageId ? 'Edit village details' : 'Add village'}
            value={villageName}
            busy={submitting}
            onChange={setVillageName}
            onSave={handleSubmitVillage}
            onBack={() => {
              setShowVillageEditor(false);
              setEditingVillageId(null);
              setVillageName('');
            }}
          />
        );
      }

      return (
        <VillagesScreen
          selectedDay={selectedDayScreen}
          villages={villages.filter((village) => village.day === selectedDayScreen)}
          onEditVillage={(village) => {
            setEditingVillageId(village.id);
            setVillageName(village.name);
            setSelectedDay(village.day);
            setSelectedDayScreen(village.day);
            setShowVillageEditor(true);
          }}
          onDeleteVillage={handleDeleteVillage}
          onOpenVillage={openVillage}
          onBack={() => {
            setSelectedDayScreen(null);
            setVillageName('');
            setEditingVillageId(null);
            setShowVillageEditor(false);
          }}
          onAddVillage={() => {
            setEditingVillageId(null);
            setVillageName('');
            setShowVillageEditor(true);
          }}
        />
      );
    }

    if (dashboard) {
      return (
        <DashboardScreen
          dashboard={dashboard}
          email={session.user.email}
          phoneNumber={session.user.phone_number}
          role={session.user.role}
          onOpenDay={(day) => {
            setSelectedDay(day);
            setSelectedDayScreen(day);
            setVillageName('');
            setEditingVillageId(null);
          }}
          onLogout={handleLogout}
        />
      );
    }

    return <View style={styles.loadingCard} />;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={[styles.backgroundAccentTop, styles.nonInteractive]} />
      <View style={[styles.backgroundAccentBottom, styles.nonInteractive]} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {!session ? (
          authMode === 'login' ? (
            <LoginScreen
              errorMessage={errorMessage}
              identifier={identifier}
              onIdentifierChange={setIdentifier}
              onPasswordChange={setPassword}
              onShowRegister={showRegister}
              onSubmit={handleLogin}
              password={password}
              submitting={submitting}
            />
          ) : (
            <RegisterScreen
              email={registerEmail}
              errorMessage={errorMessage}
              fullName={registerFullName}
              onEmailChange={setRegisterEmail}
              onFullNameChange={setRegisterFullName}
              onPasswordChange={setRegisterPassword}
              onPhoneNumberChange={setRegisterPhoneNumber}
              onRoleChange={setRegisterRole}
              onShowLogin={showLogin}
              onSubmit={handleRegister}
              password={registerPassword}
              phoneNumber={registerPhoneNumber}
              role={registerRole}
              submitting={submitting}
            />
          )
        ) : (
          renderAuthenticatedView()
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4E8DA',
    position: 'relative',
  },
  backgroundAccentTop: {
    position: 'absolute',
    top: -160,
    right: -40,
    width: 340,
    height: 340,
    borderRadius: 170,
    backgroundColor: '#F8D7AE',
    opacity: 0.45,
  },
  backgroundAccentBottom: {
    position: 'absolute',
    bottom: -120,
    left: -80,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: '#C5DCCF',
    opacity: 0.55,
  },
  nonInteractive: {
    pointerEvents: 'none',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 28,
  },
  loadingCard: {
    minHeight: 240,
  },
});
