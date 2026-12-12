(function(){
'use strict';
angular.module('spendingAnalytics')
.factory('TransactionFactory',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var factory={};
factory.getTransactions=function(){
var url=API_CONFIG.baseUrl+API_CONFIG.endpoints.transactions;
return $http.get(url,{timeout:API_CONFIG.timeout})
.then(function(response){
return response.data.transactions||[];
})
.catch(function(error){
console.error('TransactionFactory.getTransactions error:',error);
if(error.status===-1||error.status===0){
return[
{transactionId:'t1',cardId:'c1',cardName:'Visa Card',amount:5000,category:'Food & Dining',date:'2024-01-15'},
{transactionId:'t2',cardId:'c1',cardName:'Visa Card',amount:3000,category:'Fuel',date:'2024-01-20'},
{transactionId:'t3',cardId:'c2',cardName:'MasterCard',amount:7000,category:'Shopping',date:'2024-01-25'},
{transactionId:'t4',cardId:'c2',cardName:'MasterCard',amount:2000,category:'Travel',date:'2024-02-05'},
{transactionId:'t5',cardId:'c3',cardName:'Amex Card',amount:4000,category:'Entertainment',date:'2024-02-10'},
{transactionId:'t6',cardId:'c1',cardName:'Visa Card',amount:1500,category:'Utilities',date:'2024-02-15'},
{transactionId:'t7',cardId:'c3',cardName:'Amex Card',amount:6000,category:'Healthcare',date:'2024-03-01'},
{transactionId:'t8',cardId:'c2',cardName:'MasterCard',amount:8000,category:'Education',date:'2024-03-10'},
{transactionId:'t9',cardId:'c1',cardName:'Visa Card',amount:2500,category:'Miscellaneous',date:'2024-03-20'}
];
}
return $q.reject(error);
});
};
return factory;
}]);
})();