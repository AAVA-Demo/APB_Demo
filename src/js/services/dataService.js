/**
 * Data Service
 * @author: Senior UI Engineer
 * @description: Service to provide mock data for the application.
 */
angular.module('creditCardDashboardApp').factory('DataService', function() {
    'use strict';

    const creditCards = [
        {
            "id": 1,
            "cardName": "Platinum Rewards Card",
            "bank": "Europe Bank",
            "cardNumber": "XXXX-XXXX-XXXX-4567",
            "creditLimit": 50000,
            "availableCredit": 32000,
            "outstanding": 18000,
            "billingDate": "5",
            "dueDate": "25"
        },
        {
            "id": 2,
            "cardName": "Gold Travel Card",
            "bank": "Europe Bank",
            "cardNumber": "XXXX-XXXX-XXXX-6789",
            "creditLimit": 30000,
            "availableCredit": 18000,
            "outstanding": 12000,
            "billingDate": "10",
            "dueDate": "30"
        },
        {
            "id": 3,
            "cardName": "Digital Shopping Card",
            "bank": "Europe Bank",
            "cardNumber": "XXXX-XXXX-XXXX-9876",
            "creditLimit": 2000,
            "availableCredit": 1300,
            "outstanding": 700,
            "billingDate": "12",
            "dueDate": "2"
        }
    ];

    // Function to generate realistic mock transactions
    function generateTransactions() {
        const transactions = [];
        const merchants = [
            { name: 'Amazon Spain', category: 'Shopping' },
            { name: 'PcComponentes', category: 'Shopping' },
            { name: 'Glovo', category: 'Food' },
            { name: 'Just Eat Spain', category: 'Food' },
            { name: 'Uber', category: 'Transport' },
            { name: 'Cabify', category: 'Transport' },
            { name: 'MediaMarkt Digital', category: 'Shopping' },
            { name: 'Mercadona Online', category: 'Food' },
            { name: 'Entradas', category: 'Entertainment' },
            { name: 'eDreams', category: 'Travel' },
            { name: 'PromoFarma', category: 'Health' },
            { name: 'Worten', category: 'Shopping' }
        ];
        const today = new Date();
        let transactionId = 1;

        for (let i = 0; i < 100; i++) {
            const randomMonth = Math.floor(Math.random() * 12); // 0-11 months ago
            const randomDay = Math.floor(Math.random() * 28) + 1;
            const merchantInfo = merchants[Math.floor(Math.random() * merchants.length)];
            
            let transactionDate = new Date(today.getFullYear(), today.getMonth() - randomMonth, 1);
            transactionDate.setDate(randomDay);

            // Ensure date is not in the future
            if (transactionDate > today) {
                transactionDate.setFullYear(transactionDate.getFullYear() - 1);
            }

            let amount;
            switch (merchantInfo.category) {
                case 'Travel': amount = 150 + Math.random() * 850; break;
                case 'Shopping': amount = 20 + Math.random() * 300; break;
                case 'Food': amount = 10 + Math.random() * 40; break;
                case 'Entertainment': amount = 15 + Math.random() * 100; break;
                default: amount = 5 + Math.random() * 50; break;
            }

            transactions.push({
                id: transactionId++,
                date: transactionDate.toISOString().split('T')[0], // YYYY-MM-DD
                merchant: merchantInfo.name,
                amount: parseFloat(amount.toFixed(2)),
                category: merchantInfo.category,
                cardId: Math.floor(Math.random() * 3) + 1 // Assign to card 1, 2, or 3
            });
        }
        return transactions;
    }

    const transactions = generateTransactions();

    // Service API
    return {
        getCreditCards: function() {
            return creditCards;
        },
        getTransactions: function() {
            return transactions;
        }
    };
});
