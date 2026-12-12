(function(){
'use strict';
angular.module('spendingInsights.module')
.factory('insightsService',['$http','$q',function($http,$q){
return{
getSpendingInsights:function(userId,dateRange){
const params={userId:userId};
if(dateRange){
params.from=dateRange.from;
params.to=dateRange.to;
}
return $http.get('/api/insights/spending',{params:params})
.then(function(response){
return response.data;
})
.catch(function(){
return{userId:userId,period:'',totalSpend:0,categorySpending:[],monthlyTrends:[]};
});
},
getTransactionsByCategory:function(category,dateRange){
const params={category:category};
if(dateRange){
params.from=dateRange.from;
params.to=dateRange.to;
}
return $http.get('/api/transactions',{params:params})
.then(function(response){
return response.data;
})
.catch(function(){
return[];
});
}
};
}]);
})();