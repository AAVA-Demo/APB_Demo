(function(){
'use strict';
angular.module('creditCardApp').factory('transactionDataService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var cache=$cacheFactory('transactionCache');
var apiBase='/api';
function getTransactions(dateRange){
var cacheKey='transactions_'+dateRange.from+'_'+dateRange.to;
var cached=cache.get(cacheKey);
if(cached){return $q.resolve(cached);}
return $http.get(apiBase+'/transactions/summary',{params:{from:dateRange.from,to:dateRange.to}}).then(function(response){
cache.put(cacheKey,response.data);
return response.data;
}).catch(function(error){
return getMockTransactionData();
});
}
function getMockTransactionData(){
var summary={
userId:'user123',
period:'2024-01',
categoryBreakdown:{
'Food & Dining':3500,
'Fuel':1200,
'Shopping':2800,
'Travel':1500,
'Entertainment':800,
'Utilities':600,
'Healthcare':400,
'Education':500,
'Miscellaneous':1200
},
cardWiseSpend:[{
cardId:'card1',
totalSpend:5000
},{
cardId:'card2',
totalSpend:4000
},{
cardId:'card3',
totalSpend:3500
}],
monthlyTrend:[{
month:'2023-07',
totalSpend:10000
},{
month:'2023-08',
totalSpend:11500
},{
month:'2023-09',
totalSpend:10800
},{
month:'2023-10',
totalSpend:12000
},{
month:'2023-11',
totalSpend:11200
},{
month:'2023-12',
totalSpend:12500
}]
};
return $q.resolve(summary);
}
return{
getTransactions:getTransactions
};
}]);
})();