(function(){
'use strict';
angular.module('creditCardApp').service('TransactionDataService',['$http','$q','AuthService',function($http,$q,AuthService){
var vm=this;
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var generateMockTransactions=function(){
var transactions=[];
var startDate=new Date();
startDate.setMonth(startDate.getMonth()-12);
for(var i=0;i<200;i++){
var date=new Date(startDate.getTime()+Math.random()*(Date.now()-startDate.getTime()));
transactions.push({
transactionId:'TXN'+String(10000+i),
cardId:'CC00'+String(Math.floor(Math.random()*3)+1),
amount:Math.floor(Math.random()*5000)+100,
date:date.toISOString(),
category:categories[Math.floor(Math.random()*categories.length)],
merchantName:'Merchant '+String(i%50),
description:'Transaction '+String(i)
});
}
return transactions;
};
var mockTransactions=generateMockTransactions();
vm.getMonthlyTransactions=function(){
var deferred=$q.defer();
var config={headers:{'Authorization':'Bearer '+AuthService.getToken()}};
var currentMonth=new Date().getMonth();
var currentYear=new Date().getFullYear();
var filtered=mockTransactions.filter(function(t){
var d=new Date(t.date);
return d.getMonth()===currentMonth&&d.getFullYear()===currentYear;
});
setTimeout(function(){
deferred.resolve({data:filtered});
},400);
return deferred.promise;
};
vm.getTransactionHistory=function(months){
var deferred=$q.defer();
var config={headers:{'Authorization':'Bearer '+AuthService.getToken()}};
var cutoffDate=new Date();
cutoffDate.setMonth(cutoffDate.getMonth()-(months||12));
var filtered=mockTransactions.filter(function(t){
return new Date(t.date)>=cutoffDate;
});
setTimeout(function(){
deferred.resolve({data:filtered});
},800);
return deferred.promise;
};
}]);
})();