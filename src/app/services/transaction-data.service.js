(function(){
'use strict';
angular.module('creditCardApp').service('TransactionDataService',['$http','$q','API_CONFIG',TransactionDataService]);
function TransactionDataService($http,$q,API_CONFIG){
var vm=this;
vm.getTransactions=getTransactions;
function getTransactions(startDate,endDate,category){
var deferred=$q.defer();
var params={start:startDate,end:endDate};
if(category)params.category=category;
$http.get(API_CONFIG.baseUrl+'/transactions',{params:params}).then(function(response){
deferred.resolve(response.data);
},function(error){
var mockTransactions=generateMockTransactions();
if(category){
mockTransactions=mockTransactions.filter(function(t){return t.category===category;});
}
deferred.resolve(mockTransactions);
});
return deferred.promise;
}
function generateMockTransactions(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var merchants=['Starbucks','Shell Gas','Amazon','Delta Airlines','Netflix','Electric Co','Hospital','University','Misc Store'];
var transactions=[];
for(var i=0;i<50;i++){
var catIdx=Math.floor(Math.random()*categories.length);
transactions.push({transactionId:'t'+i,date:new Date(Date.now()-Math.random()*365*24*60*60*1000).toISOString(),amount:Math.random()*200+10,category:categories[catIdx],merchant:merchants[catIdx],cardId:'c'+(Math.floor(Math.random()*3)+1)});
}
return transactions;
}
}
})();