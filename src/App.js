import config from './assets/components/config.json';

import { UserCardTests } from './components/tests/UserCardTests';

function App()
{
	if (config.debugMode)
	{
		console.log('Debug mode is ON');
		return (
			<section className='tests'>
				<h1>Hooks tests</h1>
				<div style={{marginLeft: "50px"}}>
					<UserCardTests/>
				</div>
			</section>
		)
	}
}

export default App;