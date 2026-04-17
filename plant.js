$(document).ready(function() {
    // 1. SESSION CHECK: Grab the logged-in user from LocalStorage
    const sessionUser = JSON.parse(localStorage.getItem('currentUser'));

    // If no one is logged in, kick them back to the login page
    if (!sessionUser) {
        window.location.href = "index.html";
        return;
    }

    // 2. UI UPDATE: Set the name in the sidebar (Matches your screenshot)
    $('.user-name').text(sessionUser.firstName);
    $('.user-role').text(sessionUser.role);

    // 3. DATA SOURCE: Pull the initial list from your user.js/database.js file
    // We use the spread operator [...] so we don't accidentally overwrite the original DB
    let plants = [...DB.plants]; 

    let comparisons = 0;

    // 4. TABLE RENDERER
    function loadTable(data) {
        let rows = "";
        data.forEach(p => {
            rows += `<tr>
                <td>${p.name}</td>
                <td class="italic">${p.species}</td>
                <td>${p.location}</td>
                <td class="bold-green">${p.quantity}</td>
            </tr>`;
        });
        $('#plantData').html(rows);
    }

    // Initial Load
    loadTable(plants);

    // 5. SORTING ALGORITHMS
    function strandSort(list) {
        let result = [];
        while (list.length > 0) {
            let sublist = [list.shift()];
            for (let i = 0; i < list.length; i++) {
                comparisons++;
                if (list[i].quantity > sublist[sublist.length - 1].quantity) {
                    sublist.push(list.splice(i, 1)[0]);
                    i--; 
                }
            }
            result = merge(result, sublist);
        }
        return result;
    }

    function merge(left, right) {
        let res = [];
        while (left.length > 0 && right.length > 0) {
            comparisons++;
            res.push(left[0].quantity < right[0].quantity ? left.shift() : right.shift());
        }
        return res.concat(left).concat(right);
    }

    // 6. BUTTON TRIGGER
    $('#sortBtn').click(function() {
        comparisons = 0;
        let algo = $('#algorithm').val();
        let dataToSort = [...plants]; // Always sort from the original list for comparison
        let start = performance.now();

        if (algo === "strand") {
            dataToSort = strandSort(dataToSort);
        } else {
            // Bubble Sort
            for (let i = 0; i < dataToSort.length; i++) {
                for (let j = 0; j < dataToSort.length - i - 1; j++) {
                    comparisons++;
                    if (dataToSort[j].quantity > dataToSort[j + 1].quantity) {
                        [dataToSort[j], dataToSort[j + 1]] = [dataToSort[j + 1], dataToSort[j]];
                    }
                }
            }
        }

        let end = performance.now();
        
        // Update Table and Stats
        loadTable(dataToSort);
        $('#timeTaken').text((end - start).toFixed(4));
        $('#comparisons').text(comparisons);
    });
});