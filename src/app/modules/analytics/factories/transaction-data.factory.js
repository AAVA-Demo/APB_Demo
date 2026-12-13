(function(){
'use strict';
angular.module('analyticsModule').factory('TransactionDataFactory',['$http','$q','API_BASE_URL','AuthService',function($http,$q,API_BASE_URL,AuthService){
var factory={};
factory.fetchTransactions=function(dateRange){
var deferred=$q.defer();
var params={startDate:dateRange.startDate.toISOString().substr(0,10),endDate:dateRange.endDate.toISOString().substr(0,10)};
$http.get(API_BASE_URL+'/api/transactions',{params:params,headers:AuthService.getAuthHeaders()}).then(function(response){
deferred.resolve(response.data);
},function(error){
var mockData=factory.generateMockTransactions(dateRange);
deferred.resolve(mockData);
});
return deferred.promise;
};
factory.generateMockTransactions=function(dateRange){
var transactions=[];
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var merchants={'Food & Dining':['Pizza Hut','Starbucks','McDonalds'],Fuel:['Shell Gas','BP Station'],Shopping:['Amazon','Walmart'],Travel:['United Airlines','Marriott Hotel'],Entertainment:['Netflix','AMC Theaters'],Utilities:['Electric Company','Internet Provider'],Healthcare:['CVS Pharmacy','City Hospital'],Education:['University Bookstore'],Miscellaneous:['General Store']};
for(var i=0;i<50;i++){
var cat=categories[Math.floor(Math.random()*categories.length)];
var merchantList=merchants[cat]||['Unknown'];
var merchant=merchantList[Math.floor(Math.random()*merchantList.length)];
var randomDate=new Date(dateRange.startDate.getTime()+Math.random()*(dateRange.endDate.getTime()-dateRange.startDate.getTime()));
transactions.push({transactionId:'T'+i,cardId:'C00'+(Math.floor(Math.random()*3)+1),amount:Math.floor(Math.random()*500)+10,merchantName:merchant,category:cat,transactionDate:randomDate,description:merchant+' purchase'});
}
return transactions;
};
return factory;
}]);
TransactionDataFactory.$inject=['$http','$q','API_BASE_URL','AuthService'];
})();