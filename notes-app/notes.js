// import fs from 'fs'
// fs.writeFileSync('notes.txt', 'I live in Philadelphia')

// const command = process.argv[2]

// if (command === 'add'){
//     console.log('Adding note!')
// } else if(command === 'remove'){
//     console.log('Removing note!')
// }

// Yargs
import yargs from 'yargs'
import {hideBin} from 'yargs/helpers';
import { readFileSync, writeFileSync, existsSync} from 'node:fs'

// eslint-disable-next-line no-undef
yargs(hideBin(process.argv))
    .version('1.1.0')
    .command({
        command: 'add',
        describe: 'Add a new note',
        builder: {
            title:{
                describe: 'Note title',
                demandOption: true,
                type: 'string'
            },
            body: {
                describe: 'Note body',
                demandOption: true,
                type: 'string'
            }
        },
        handler: function(argv){
            const note ={
                title: argv.title,
                body: argv.body
            }
            console.log('Title: ' + argv.title)
            console.log('Body: ' + argv.body)
            
            const filePath = './notes.json'

            if (existsSync(filePath)) {
                const rawData = readFileSync(filePath, 'utf8')
                const notesArray = JSON.parse(rawData)
                notesArray.push(note)
                writeFileSync(filePath, JSON.stringify(notesArray, null, 2))
            } else {
                writeFileSync(filePath, JSON.stringify([note], null, 2))
            }

            
        }
    })
    .command({
        command: 'remove',
        describe: 'Remove a note',
        builder: {
            option:{
                describe: 'Note option',
                demandOption: true,
                type: 'number'
            },
        },
        handler: function(argv){

            const filePath = './notes.json'

            if (existsSync(filePath)) {
                const rawData = readFileSync(filePath, 'utf8')
                const notesArray = JSON.parse(rawData)

                notesArray.splice(argv.option-1, 1)
                
                console.log(notesArray)
                writeFileSync(filePath, JSON.stringify(notesArray, null, 2))
                
                console.log('Successfully deleted note')
            } else{
                console.log('File doesnt exist')
            }
        }
    })
    .command({
        command: 'list',
        describe: 'List all notes',
        handler: function(){
            const filePath = './notes.json'

            if (existsSync(filePath)) {
                const rawData = readFileSync(filePath, 'utf8')
                const notesArray = JSON.parse(rawData)
                notesArray.forEach((note, i) => {
                    console.log(`${i + 1}. ${note.title} - ${note.body}`)
                })
            } else {
                console.log('No file found.')
            }
        }
    })
.parse()

