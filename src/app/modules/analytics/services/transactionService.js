(function(){
'use strict';
angular.module('analyticsModule').factory('TransactionService',['$http','$q',function($http,$q){
var factory={};
factory.getTransactions=function(params){
var deferred=$q.defer();
var period=params.period||'12months';
$http.get('/api/transactions',{params:{period:period},cache:true}).then(function(response){
deferred.resolve(response.data);
},function(error){
var mockData=factory.mockTransactions();
deferred.resolve(mockData);
});
return deferred.promise;
};
factory.mockTransactions=function(){
var transactions=[];
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var merchants=['Restaurant A','Gas Station B','Mall C','Airline D','Cinema E','Electric Co','Hospital F','University G','Store H'];
for(var i=0;i<100;i++){
var cat=categories[Math.floor(Math.random()*categories.length)];
var merch=merchants[Math.floor(Math.random()*merchants.length)];
var amt=Math.floor(Math.random()*5000)+100;
var d=new Date();
d.setDate(d.getDate()-Math.floor(Math.random()*365));
transactions.push({transactionId:'t'+i,cardId:'c'+(Math.floor(Math.random()*3)+1),amount:amt,category:cat,merchant:merch,transactionDate:d,description:cat+' at '+merch});
}
return transactions;
};
return factory;
}]);
})();