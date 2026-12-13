(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q','API_ENDPOINTS',function($http,$q,API_ENDPOINTS){
var self=this;
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var mockTransactions=[];
for(var i=0;i<120;i++){
var date=new Date();
date.setDate(date.getDate()-Math.floor(Math.random()*365));
mockTransactions.push({transactionId:'txn-'+i,cardId:'card-00'+(Math.floor(Math.random()*3)+1),amount:Math.floor(Math.random()*5000)+100,transactionDate:date,category:categories[Math.floor(Math.random()*categories.length)],merchant:'Merchant '+i,description:'Transaction '+i,transactionType:'debit'});
}
self.getMonthlyTransactions=function(){
var deferred=$q.defer();
setTimeout(function(){
var currentMonth=new Date().getMonth();
var filtered=mockTransactions.filter(function(t){
return new Date(t.transactionDate).getMonth()===currentMonth;
});
deferred.resolve(angular.copy(filtered));
},300);
return deferred.promise;
};
self.getTransactions=function(dateRange){
var deferred=$q.defer();
setTimeout(function(){
if(!dateRange||!dateRange.start||!dateRange.end){
deferred.resolve(angular.copy(mockTransactions));
return;
}
var filtered=mockTransactions.filter(function(t){
var tDate=new Date(t.transactionDate);
return tDate>=dateRange.start&&tDate<=dateRange.end;
});
deferred.resolve(angular.copy(filtered));
},300);
return deferred.promise;
};
self.getCurrentMonthTransactions=function(){
return self.getMonthlyTransactions();
};
self.getCardTransactions=function(cardId){
var deferred=$q.defer();
setTimeout(function(){
var filtered=mockTransactions.filter(function(t){
return t.cardId===cardId;
});
deferred.resolve(angular.copy(filtered));
},300);
return deferred.promise;
};
}]);
})();