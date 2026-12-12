(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['$http','$q','AuthFactory',function($http,$q,AuthFactory){
var factory={};
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var mockTransactions=[];
var startDate=new Date();
startDate.setMonth(startDate.getMonth()-12);
for(var i=0;i<200;i++){
var txDate=new Date(startDate.getTime()+Math.random()*(Date.now()-startDate.getTime()));
var cardIds=['card1','card2','card3'];
mockTransactions.push({
transactionId:'tx'+i,
userId:'user123',
cardId:cardIds[Math.floor(Math.random()*cardIds.length)],
amount:Math.round(Math.random()*5000*100)/100,
date:txDate,
category:categories[Math.floor(Math.random()*categories.length)],
merchant:'Merchant '+i,
description:'Transaction '+i
});
}
factory.getTransactions=function(userId,startDate,endDate){
var deferred=$q.defer();
setTimeout(function(){
var filtered=mockTransactions.filter(function(tx){
var txDate=new Date(tx.date);
return tx.userId===userId&&txDate>=new Date(startDate)&&txDate<=new Date(endDate);
});
deferred.resolve(angular.copy(filtered));
},600);
return deferred.promise;
};
factory.getMonthlyTransactions=function(){
var deferred=$q.defer();
var now=new Date();
var firstDay=new Date(now.getFullYear(),now.getMonth(),1);
var lastDay=new Date(now.getFullYear(),now.getMonth()+1,0);
setTimeout(function(){
var filtered=mockTransactions.filter(function(tx){
var txDate=new Date(tx.date);
return txDate>=firstDay&&txDate<=lastDay;
});
deferred.resolve(angular.copy(filtered));
},400);
return deferred.promise;
};
return factory;
}]);
})();