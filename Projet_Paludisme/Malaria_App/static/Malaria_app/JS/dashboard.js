

const chartDataElement = document.getElementById('chart-data');

const chartData = JSON.parse(chartDataElement.textContent);

const locationSelect = document.getElementById('locationSelect');

const chartCanvas = document.getElementById('prevalenceChart');

const ctx = chartCanvas.getContext('2d');



function getSelectedLocationData() {

    const selectedLocation = locationSelect.value;

    const locationData = chartData[selectedLocation];

    const years = Object.keys(locationData).sort();

    const prevalenceValues = years.map(year => locationData[year]);

    return {
        years: years,
        values: prevalenceValues
    };
}



const initialData = getSelectedLocationData();

const prevalenceChart = new Chart(ctx, {

    type: 'line',

    data: {
        labels: initialData.years,

        datasets: [{
            label: 'Prévalence du paludisme (%)',

            data: initialData.values,

            borderColor: '#E85D75',

            backgroundColor: 'rgba(232, 93, 117, 0.15)',

            pointBackgroundColor: '#9670C9',

            pointBorderColor: '#FFFFFF',

            pointBorderWidth: 3,

            pointRadius: 6,

            pointHoverRadius: 9,

            borderWidth: 3,

            tension: 0.4,

            fill: true
        }]
    },

    options: {

        responsive: true,

        maintainAspectRatio: false,

        interaction: {
            intersect: false,
            mode: 'index'
        },

        plugins: {

            legend: {
                display: true,
                labels: {
                    usePointStyle: true,
                    font: {
                        family: 'DM Sans',
                        size: 13
                    }
                }
            },

            tooltip: {
                backgroundColor: '#302B38',
                padding: 12,
                callbacks: {
                    label: function(context) {
                        return 'Prévalence : ' + context.parsed.y + '%';
                    }
                }
            }
        },

        scales: {

            x: {
                title: {
                    display: true,
                    text: 'Année d’enquête'
                },

                grid: {
                    display: false
                }
            },

            y: {
                beginAtZero: true,

                max: 100,

                title: {
                    display: true,
                    text: 'Prévalence (%)'
                },

                ticks: {
                    callback: function(value) {
                        return value + '%';
                    }
                }
            }
        }
    }
});



locationSelect.addEventListener('change', function() {

    const updatedData = getSelectedLocationData();

    prevalenceChart.data.labels = updatedData.years;

    prevalenceChart.data.datasets[0].data = updatedData.values;

    prevalenceChart.update();

});
