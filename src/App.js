import React, { Component } from 'react';
import profileImage from './profile.svg';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      Person: {
        fullName: 'Ada Lovelace',
        bio: 'Mathematician and writer who imagined how machines could go beyond calculation.',
        imgSrc: profileImage,
        profession: 'Computer Science Pioneer',
      },
      shows: false,
      elapsedSeconds: 0,
    };
  }

  componentDidMount() {
    this.timerId = setInterval(() => {
      this.setState((previousState) => ({
        elapsedSeconds: previousState.elapsedSeconds + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timerId);
  }

  toggleProfile = () => {
    this.setState((previousState) => ({
      shows: !previousState.shows,
    }));
  };

  render() {
    const { Person, shows, elapsedSeconds } = this.state;

    return (
      <main className="App">
        <section className="profile-panel">
          <p className="eyebrow">React State Checkpoint</p>
          <h1>Class Component Profile</h1>

          <button className="toggle-button" type="button" onClick={this.toggleProfile}>
            {shows ? 'Hide profile' : 'Show profile'}
          </button>

          {shows && (
            <article className="profile-card">
              <img className="profile-photo" src={Person.imgSrc} alt={Person.fullName} />
              <div className="profile-content">
                <h2>{Person.fullName}</h2>
                <p className="profession">{Person.profession}</p>
                <p>{Person.bio}</p>
              </div>
            </article>
          )}

          <p className="timer">
            Time since component mounted: <span>{elapsedSeconds}</span> seconds
          </p>
        </section>
      </main>
    );
  }
}

export default App;
