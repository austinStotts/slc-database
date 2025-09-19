import React, { Component } from 'react';
import './App.css';

import DisplayArea from './components/DisplayArea.jsx';
import SelectAll from './components/SelectAll.jsx';
import CustomQuery from './components/CustomQuery.jsx';
import Search from './components/search.jsx';

import Break from './components/break.jsx';

class App extends Component {
  constructor () {
    super();

    this.state = {
      displayString: '',
      displayStyles: {}
    }

    this.updateState = this.updateState.bind(this);
  }

  updateState (pair) {
    this.setState( pair, () => {
      console.log(`state was updated`);
    })
  }

  render () {
    return (
      <div className="App">
        <h1 className='title'>Steve's Super Duper Database Machine</h1>
        <DisplayArea styles={this.state.displayStyles} data={this.state.displayString}/>
        <SelectAll updateState={this.updateState}/>
        <Break />
        <CustomQuery updateState={this.updateState}/>
        <Break />
        <Search updateState={this.updateState}/>
      </div>
    );
  }
}

export default App;
