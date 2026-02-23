import { useState } from 'react'
// import './App.css'
import { RecursiveComponent } from './RecursiveComponent'
import { Card, CardBody, CardFooter, CardHeader } from './composition'
import { DangerButton, SuccessButton } from './partialApplication'

const nestedObject = {
	a: 1,
	b: {
		b1: 4,
		b2: {
			b23: 'Hello',
		},
		b3: {
			b31: {
				message: 'Hi',
			},
			b32: {
				message: 'Hi',
			}
		}
	},
	c: {
		c1: 2,
		c2: 3,
	}
}

export function FileTree({ structure }) {
    return <ul>
		{
			structure.map((item) => {
				if (Object.hasOwn(item, 'name') && Object.hasOwn(item, 'children')) {

					return <>
							<li>{item.name}</li>
							<ul>
								<FileTree structure={item.children}/>
						   	</ul>
						   </>

				} else if (Object.hasOwn(item, 'name')) {

					return <li>{item.name}</li>
				}
			})
		}
	</ul>
}

export const sampleStructure = [
  { name: "file1.txt" },
  {
    name: "Folder1",
    children: [
      { name: "file2.txt" },
      {
        name: "Subfolder1",
        children: [{ name: "file3.txt" }]
      }
    ]
  }
];

function App() {

//   return (
//     <>
// 		<RecursiveComponent data={nestedObject} />
//       	<FileTree structure={sampleStructure} />
//     </>
//   )

	return (
		<>
			<Card>
				<CardHeader title="Card 1" />
				<CardBody>
					<p>This is the card body</p>
				</CardBody>
				<CardFooter>
					<p>And this is the footer</p>
				</CardFooter>
			</Card>

			<Card>
				<CardBody>
					<p>This is the card body</p>
				</CardBody>
				<CardHeader title="Card 2" />
				

			</Card>
			<DangerButton text="Do not click" />
			<SuccessButton />
		</>
	)
}

export default App
