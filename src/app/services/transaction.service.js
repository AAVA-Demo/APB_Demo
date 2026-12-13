(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q',function($http,$q){
var self=this;
var mockTransactions=[];
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var merchants=['Restaurant A','Gas Station B','Store C','Hotel D','Cinema E','Electric Co','Hospital F','University G','Other H'];
for(var i=0;i<100;i++){
var monthOffset=Math.floor(i/8);
var date=new Date();
date.setMonth(date.getMonth()-monthOffset);
mockTransactions.push({
transactionId:'T'+String(1000+i),
amount:Math.floor(Math.random()*5000)+100,
category:categories[Math.floor(Math.random()*categories.length)],
date:date.toISOString(),
merchant:merchants[Math.floor(Math.random()*merchants.length)],
cardId:'C00'+String(Math.floor(Math.random()*3)+1)
});
}
self.getTransactions=function(period){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockTransactions);
},150);
return deferred.promise;
};
self.getMonthlyTransactions=function(){
var deferred=$q.defer();
var currentMonth=new Date().getMonth();
var currentYear=new Date().getFullYear();
var filtered=mockTransactions.filter(function(t){
var tDate=new Date(t.date);
return tDate.getMonth()===currentMonth&&tDate.getFullYear()===currentYear;
});
deferred.resolve(filtered);
return deferred.promise;
};
}]);
})();