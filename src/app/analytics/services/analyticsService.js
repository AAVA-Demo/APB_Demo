(function(){
'use strict';
angular.module('analytics.module')
.factory('analyticsService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
const cache=$cacheFactory('analyticsCache');
return{
getSpendingAnalytics:function(userId,dateRange,categories){
const cacheKey='analytics_'+userId+'_'+dateRange+'_'+categories;
const cached=cache.get(cacheKey);
if(cached){
return $q.resolve(cached);
}
const params={userId:userId};
if(dateRange){
params.from=dateRange.from;
params.to=dateRange.to;
}
if(categories){
params.categories=categories;
}
return $http.get('/api/analytics/spending',{params:params})
.then(function(response){
cache.put(cacheKey,response.data,300000);
return response.data;
})
.catch(function(){
return{userId:userId,period:'',totalSpend:0,categoryBreakdown:[],monthlyTrends:[]};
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