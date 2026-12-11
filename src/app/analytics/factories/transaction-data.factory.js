(function(){
'use strict';
angular.module('analytics.module').factory('TransactionDataFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var API_BASE='/api';
var factory={};
factory.fetchTransactions=function(userId,period){
var mockTransactions=[
{transactionId:'t1',amount:5000,category:'Food & Dining',date:'2024-01-15',description:'Restaurant',cardId:'card1'},
{transactionId:'t2',amount:3000,category:'Fuel',date:'2024-01-20',description:'Gas Station',cardId:'card1'},
{transactionId:'t3',amount:8000,category:'Shopping',date:'2024-02-05',description:'Online Shopping',cardId:'card2'},
{transactionId:'t4',amount:12000,category:'Travel',date:'2024-02-10',description:'Flight Booking',cardId:'card3'},
{transactionId:'t5',amount:4000,category:'Entertainment',date:'2024-03-01',description:'Movie Tickets',cardId:'card1'},
{transactionId:'t6',amount:2000,category:'Utilities',date:'2024-03-15',description:'Electricity Bill',cardId:'card2'},
{transactionId:'t7',amount:6000,category:'Healthcare',date:'2024-04-05',description:'Medical',cardId:'card3'},
{transactionId:'t8',amount:7000,category:'Education',date:'2024-04-20',description:'Course Fee',cardId:'card1'},
{transactionId:'t9',amount:3500,category:'Miscellaneous',date:'2024-05-10',description:'Other',cardId:'card2'},
{transactionId:'t10',amount:4500,category:'Food & Dining',date:'2024-05-25',description:'Cafe',cardId:'card3'},
{transactionId:'t11',amount:2500,category:'Fuel',date:'2024-06-05',description:'Petrol',cardId:'card1'},
{transactionId:'t12',amount:9000,category:'Shopping',date:'2024-06-15',description:'Electronics',cardId:'card2'},
{transactionId:'t13',amount:15000,category:'Travel',date:'2024-07-01',description:'Hotel',cardId:'card3'},
{transactionId:'t14',amount:3000,category:'Entertainment',date:'2024-07-20',description:'Concert',cardId:'card1'},
{transactionId:'t15',amount:1800,category:'Utilities',date:'2024-08-05',description:'Internet',cardId:'card2'},
{transactionId:'t16',amount:5500,category:'Healthcare',date:'2024-08-25',description:'Pharmacy',cardId:'card3'},
{transactionId:'t17',amount:8000,category:'Education',date:'2024-09-10',description:'Books',cardId:'card1'},
{transactionId:'t18',amount:2200,category:'Miscellaneous',date:'2024-09-20',description:'Gifts',cardId:'card2'},
{transactionId:'t19',amount:6000,category:'Food & Dining',date:'2024-10-05',description:'Dinner',cardId:'card3'},
{transactionId:'t20',amount:3200,category:'Fuel',date:'2024-10-15',description:'Gas',cardId:'card1'},
{transactionId:'t21',amount:7500,category:'Shopping',date:'2024-11-01',description:'Clothing',cardId:'card2'},
{transactionId:'t22',amount:10000,category:'Travel',date:'2024-11-20',description:'Train',cardId:'card3'},
{transactionId:'t23',amount:4200,category:'Entertainment',date:'2024-12-05',description:'Streaming',cardId:'card1'},
{transactionId:'t24',amount:2100,category:'Utilities',date:'2024-12-15',description:'Water Bill',cardId:'card2'}
];
return $q.resolve(mockTransactions);
};
return factory;
}]);
})();