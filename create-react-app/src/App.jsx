import React from 'react';
import './App.css';

class App extends React.Component {
  constructor(props) {
    super(props);
    
    // Initialize state
    this.state = {
      Person: {
        fullName: "Cristiano Ronaldo",
        bio: "Portuguese professional footballer who plays as a forward for and captains both Saudi Pro League club Al Nassr and the Portugal national team.",
        imgSrc: "https://assets.goal.com/images/v3/blt808b079975312b1a/GettyImages-1245965736.jpg",
        profession: "Professional Footballer"
      },
      shows: false,
      mountTime: new Date(),
      timeSinceMount: 0
    };
  }

  // Toggle show state
  toggleShow = () => {
    this.setState(prevState => ({
      shows: !prevState.shows
    }));
  };

  // Component lifecycle methods
  componentDidMount() {
    // Set up interval when component mounts
    this.interval = setInterval(() => {
      const currentTime = new Date();
      const timeDiff = Math.floor((currentTime - this.state.mountTime) / 1000); // in seconds
      
      this.setState({
        timeSinceMount: timeDiff
      });
    }, 1000); // Update every second
  }

  componentWillUnmount() {
    // Clean up interval when component unmounts
    clearInterval(this.interval);
  }

  render() {
    const { Person, shows, timeSinceMount } = this.state;

    return (
      <div className="App">
        <header className="App-header">
          <h1>Person Profile App</h1>
          <p className="timer">
            ⏰ Time since component mounted: <strong>{timeSinceMount}</strong> seconds
          </p>
          
          <button 
            className="toggle-btn"
            onClick={this.toggleShow}
          >
            {shows ? 'Hide Profile' : 'Show Profile'}
          </button>

          {shows && (
            <div className="profile-card">
              <div className="profile-header">
                <h2>{Person.fullName}</h2>
                <span className="profession-badge">{Person.profession}</span>
              </div>
              
              <div className="profile-image">
                <img 
                  src={Person.imgSrc} 
                  alt={Person.fullName}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x300?text=Image+Not+Found';
                  }}
                />
              </div>
              
              <div className="profile-bio">
                <h3>About</h3>
                <p>{Person.bio}</p>
              </div>
              
              <div className="profile-details">
                <div className="detail-item">
                  <span className="detail-label">Profession:</span>
                  <span className="detail-value">{Person.profession}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Status:</span>
                  <span className="detail-value active">Active</span>
                </div>
              </div>
            </div>
          )}

          {!shows && (
            <div className="placeholder-message">
              <p>Click the button above to reveal the person's profile!</p>
            </div>
          )}
        </header>
      </div>
    );
  }
}

export default App;