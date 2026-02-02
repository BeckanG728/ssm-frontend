// Performance Chart
const ctx = document.getElementById('performanceChart').getContext('2d');
const performanceChart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: [],
        datasets: [{
            label: 'Puntaje',
            data: [],
            backgroundColor: 'rgba(239, 68, 68, 0.8)',
            borderColor: 'rgba(239, 68, 68, 1)',
            borderWidth: 2,
            borderRadius: 6,
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                padding: 12,
                cornerRadius: 8,
                titleFont: {
                    size: 14,
                    weight: 'bold'
                },
                bodyFont: {
                    size: 13
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 22.5,
                ticks: {
                    stepSize: 2.5,
                    font: {
                        size: 11
                    }
                },
                title: {
                    display: true,
                    text: 'PUNTAJE',
                    font: {
                        size: 12,
                        weight: 'bold'
                    }
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                }
            },
            x: {
                title: {
                    display: true,
                    text: 'MÓDULOS',
                    font: {
                        size: 12,
                        weight: 'bold'
                    }
                },
                ticks: {
                    font: {
                        size: 11
                    }
                },
                grid: {
                    display: false
                }
            }
        }
    }
});

// Progress Ring Animation
const progressValue = 0; // Change this value (0-100) to update progress
const circumference = 2 * Math.PI * 110;
const offset = circumference - (progressValue / 100) * circumference;

setTimeout(() => {
    document.querySelector('.progress-bar').style.strokeDashoffset = offset;
}, 100);