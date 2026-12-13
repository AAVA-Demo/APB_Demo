(function(){
'use strict';
angular.module('creditCardApp').service('transactionService',['$http','$q','authService',function($http,$q,authService){
const API_BASE='/api/transactions';
let cachedTransactions=null;
this.getAllTransactions=function(){
if(cachedTransactions){
return $q.resolve(cachedTransactions);
}
return $http.get(API_BASE).then(function(response){
cachedTransactions=response.data;
return cachedTransactions;
}).catch(function(error){
const mockData=[
{transactionId:'TXN001',cardId:'CC001',date:new Date('2024-01-15'),merchantName:'Starbucks',amount:45.50,category:'Food & Dining',status:'Completed',description:'Coffee and breakfast'},
{transactionId:'TXN002',cardId:'CC001',date:new Date('2024-01-16'),merchantName:'Shell Gas Station',amount:60.00,category:'Fuel',status:'Completed',description:'Fuel refill'},
{transactionId:'TXN003',cardId:'CC002',date:new Date('2024-01-17'),merchantName:'Amazon',amount:150.00,category:'Shopping',status:'Completed',description:'Electronics purchase'},
{transactionId:'TXN004',cardId:'CC002',date:new Date('2024-01-18'),merchantName:'Delta Airlines',amount:450.00,category:'Travel',status:'Completed',description:'Flight booking'},
{transactionId:'TXN005',cardId:'CC003',date:new Date('2024-01-19'),merchantName:'Netflix',amount:15.99,category:'Entertainment',status:'Completed',description:'Monthly subscription'},
{transactionId:'TXN006',cardId:'CC001',date:new Date('2024-01-20'),merchantName:'Electric Company',amount:120.00,category:'Utilities',status:'Completed',description:'Monthly bill'},
{transactionId:'TXN007',cardId:'CC003',date:new Date('2024-01-21'),merchantName:'CVS Pharmacy',amount:35.00,category:'Healthcare',status:'Completed',description:'Prescription refill'},
{transactionId:'TXN008',cardId:'CC002',date:new Date('2024-01-22'),merchantName:'Coursera',amount:49.00,category:'Education',status:'Completed',description:'Online course'},
{transactionId:'TXN009',cardId:'CC001',date:new Date('2024-02-01'),merchantName:'Walmart',amount:85.00,category:'Shopping',status:'Completed',description:'Groceries'},
{transactionId:'TXN010',cardId:'CC002',date:new Date('2024-02-05'),merchantName:'Chipotle',amount:28.50,category:'Food & Dining',status:'Completed',description:'Lunch'},
{transactionId:'TXN011',cardId:'CC003',date:new Date('2024-02-10'),merchantName:'Uber',amount:22.00,category:'Travel',status:'Completed',description:'Ride to airport'},
{transactionId:'TXN012',cardId:'CC001',date:new Date('2024-02-15'),merchantName:'Target',amount:95.00,category:'Shopping',status:'Completed',description:'Household items'},
{transactionId:'TXN013',cardId:'CC002',date:new Date('2024-02-20'),merchantName:'BP Gas',amount:55.00,category:'Fuel',status:'Completed',description:'Fuel refill'},
{transactionId:'TXN014',cardId:'CC003',date:new Date('2024-02-25'),merchantName:'Spotify',amount:9.99,category:'Entertainment',status:'Completed',description:'Monthly subscription'},
{transactionId:'TXN015',cardId:'CC001',date:new Date('2024-03-01'),merchantName:'Whole Foods',amount:120.00,category:'Food & Dining',status:'Completed',description:'Organic groceries'},
{transactionId:'TXN016',cardId:'CC002',date:new Date('2024-03-05'),merchantName:'Hotels.com',amount:280.00,category:'Travel',status:'Completed',description:'Hotel booking'},
{transactionId:'TXN017',cardId:'CC003',date:new Date('2024-03-10'),merchantName:'Internet Provider',amount:75.00,category:'Utilities',status:'Completed',description:'Monthly internet bill'},
{transactionId:'TXN018',cardId:'CC001',date:new Date('2024-03-15'),merchantName:'Walgreens',amount:42.00,category:'Healthcare',status:'Completed',description:'Medical supplies'},
{transactionId:'TXN019',cardId:'CC002',date:new Date('2024-03-20'),merchantName:'Udemy',amount:89.00,category:'Education',status:'Completed',description:'Professional course'},
{transactionId:'TXN020',cardId:'CC003',date:new Date('2024-03-25'),merchantName:'Misc Store',amount:30.00,category:'Miscellaneous',status:'Completed',description:'Random purchase'}
];
cachedTransactions=mockData;
return mockData;
});
};
this.getTransactions=function(page,pageSize,filters){
return this.getAllTransactions().then(function(transactions){
let filtered=transactions;
if(filters){
if(filters.cardId){
filtered=filtered.filter(function(t){return t.cardId===filters.cardId;});
}
if(filters.category){
filtered=filtered.filter(function(t){return t.category===filters.category;});
}
if(filters.dateFrom){
filtered=filtered.filter(function(t){return new Date(t.date)>=new Date(filters.dateFrom);});
}
if(filters.dateTo){
filtered=filtered.filter(function(t){return new Date(t.date)<=new Date(filters.dateTo);});
}
if(filters.searchText){
const search=filters.searchText.toLowerCase();
filtered=filtered.filter(function(t){return t.merchantName.toLowerCase().includes(search)||t.description.toLowerCase().includes(search);});
}
}
const start=(page-1)*pageSize;
const end=start+pageSize;
return{transactions:filtered.slice(start,end),totalItems:filtered.length};
});
};
this.getTransactionById=function(transactionId){
return this.getAllTransactions().then(function(transactions){
return transactions.find(function(t){return t.transactionId===transactionId;});
});
};
this.clearCache=function(){
cachedTransactions=null;
};
}]);
})();