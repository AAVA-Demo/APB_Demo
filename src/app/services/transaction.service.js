(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q','AuthService',function($http,$q,AuthService){
var self=this;
self.fetchTransactions=function(startDate,endDate){
var params={startDate:startDate,endDate:endDate};
return $http({method:'GET',url:'/api/transactions',params:params,headers:AuthService.getAuthHeaders()}).then(function(response){
return response.data;
},function(error){
return self._getMockTransactions();
});
};
self._getMockTransactions=function(){
var transactions=[];
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var merchants=['Restaurant A','Gas Station B','Store C','Airline D','Cinema E','Electric Co','Hospital F','University G','Other H'];
var cardIds=['1','2','3'];
for(var i=0;i<50;i++){
var monthOffset=Math.floor(Math.random()*12);
var date=new Date();
date.setMonth(date.getMonth()-monthOffset);
transactions.push({
transactionId:'txn'+(i+1),
cardId:cardIds[Math.floor(Math.random()*cardIds.length)],
merchantName:merchants[Math.floor(Math.random()*merchants.length)],
amount:Math.floor(Math.random()*500)+10,
transactionDate:date.toISOString(),
category:categories[Math.floor(Math.random()*categories.length)],
description:'Transaction '+(i+1)
});
}
return transactions;
};
}]);
})();