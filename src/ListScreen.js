import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  TouchableOpacity,
  Alert
} from 'react-native';

const ListScreen = ({ navigation, route }) => {
  const [users, setUsers] = useState([
    { id: '1', username: 'john_doe', password: 'password123' },
    { id: '2', username: 'jane_smith', password: 'securepass' },
  ]);

  useEffect(() => {
    // Check if new user data was passed from HomeScreen
    if (route.params?.newUser) {
      const { newUser } = route.params;
      
      // Add the new user to the list
      setUsers(prevUsers => [
        ...prevUsers,
        {
          id: (prevUsers.length + 1).toString(),
          username: newUser.username,
          password: newUser.password
        }
      ]);
      
      // Clear the params to avoid adding the same user again
      navigation.setParams({ newUser: null });
    }
  }, [route.params?.newUser]);

  const renderUserItem = ({ item }) => (
    <View style={styles.userCard}>
      <View style={styles.userInfo}>
        <Text style={styles.username}>Username: {item.username}</Text>
        <Text style={styles.password}>Password: {item.password}</Text>
      </View>
      <View style={styles.idBadge}>
        <Text style={styles.idText}>#{item.id}</Text>
      </View>
    </View>
  );

  const handleDeleteUser = (id) => {
    Alert.alert(
      'Delete User',
      'Are you sure you want to delete this user?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setUsers(prevUsers => prevUsers.filter(user => user.id !== id));
          }
        }
      ]
    );
  };

  const renderUserItemWithDelete = ({ item }) => (
    <TouchableOpacity
      style={styles.userCard}
      onLongPress={() => handleDeleteUser(item.id)}
      activeOpacity={0.7}
    >
      <View style={styles.userInfo}>
        <Text style={styles.username}>Username: {item.username}</Text>
        <Text style={styles.password}>Password: {item.password}</Text>
      </View>
      <View style={styles.idBadge}>
        <Text style={styles.idText}>#{item.id}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Users List</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('HomeScreen')}
        >
          <Text style={styles.addButtonText}>+ Add New</Text>
        </TouchableOpacity>
      </View>

      {users.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No users found</Text>
          <TouchableOpacity
            style={styles.emptyButton}
            onPress={() => navigation.navigate('HomeScreen')}
          >
            <Text style={styles.emptyButtonText}>Add First User</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={users}
          renderItem={renderUserItemWithDelete}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Total Users: {users.length}
        </Text>
        <Text style={styles.footerNote}>
          Long press on any user to delete
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  addButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 6,
  },
  addButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  listContent: {
    padding: 20,
  },
  userCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  userInfo: {
    flex: 1,
  },
  username: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  password: {
    fontSize: 16,
    color: '#666',
  },
  idBadge: {
    backgroundColor: '#007AFF',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 15,
  },
  idText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 20,
    color: '#999',
    marginBottom: 20,
  },
  emptyButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  emptyButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    padding: 15,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
    marginBottom: 5,
  },
  footerNote: {
    fontSize: 12,
    color: '#999',
  },
});

export default ListScreen;