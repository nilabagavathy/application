
import React, { Component } from 'react';

class UserStatus extends Component {
    state = { isLoggedIn: false };

    handleToggleLogin = () => {
        this.setState((prevState) => ({
            isLoggedIn: !prevState.isLoggedIn
        }));
    };

    render() {
        return (
            <div style={styles.container}>
                {this.state.isLoggedIn ? (
                    <div>
                        <h3 style={styles.message}>Welcome, User!</h3>
                        <button onClick={this.handleToggleLogin} style={styles.button}>
                            Logout
                        </button>
                    </div>
                ) : (
                    <button onClick={this.handleToggleLogin} style={styles.button}>
                        Login
                    </button>
                )}
            </div>
        );
    }
}

const styles = {
    container: {
        textAlign: 'center',
        fontFamily: 'Arial, sans-serif',
        marginTop: '50px'
    },
    message: {
        fontSize: '20px',
        marginBottom: '10px',
        color: '#333'
    },
    button: {
        padding: '10px 20px',
        fontSize: '18px',
        cursor: 'pointer',
        backgroundColor: '#007bff', // Customize button color here
        color: '#fff',
        border: 'none',
        borderRadius: '5px'
    }
};

export default UserStatus;
