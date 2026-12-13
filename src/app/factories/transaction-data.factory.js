(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['$http','API_CONFIG','$q',function($http,API_CONFIG,$q){
return{getTransactions:function(timeRange){
var deferred=$q.defer();
var params={startDate:timeRange.startDate.toISOString(),endDate:timeRange.endDate.toISOString()};
$http.get(API_CONFIG.baseUrl+'/transactions',{params:params,timeout:API_CONFIG.timeout}).then(function(response){
deferred.resolve(response.data);},function(error){
console.error('Error fetching transactions:',error);
var mockData=generateMockTransactions(timeRange);
deferred.resolve(mockData);});
return deferred.promise;}};
function generateMockTransactions(timeRange){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var transactions=[];
var currentDate=new Date(timeRange.startDate);
while(currentDate<=timeRange.endDate){
for(var i=0;i<5;i++){
transactions.push({transactionId:'txn-'+Date.now()+'-'+i,cardId:'demo'+(i%3+1),amount:Math.floor(Math.random()*500)+50,category:categories[Math.floor(Math.random()*categories.length)],transactionDate:new Date(currentDate),description:'Transaction '+i});}
currentDate.setDate(currentDate.getDate()+7);}
return transactions;}
}]);
})();