const fs = require('fs');


fs.watch('backup', (eventType, filename, timestamp) => {
    if (filename, timestamp && eventType === 'rename') {
        console.log(`${filename} file name has been Changed`);
        console.log(`Event type: ${eventType}`);
        // console.log(`Timestamp: ${timestamp}`);
    } else {
        console.log('filename not provided');
    }
});



