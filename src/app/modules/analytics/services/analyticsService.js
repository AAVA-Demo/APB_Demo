(function(){
'use strict';
angular.module('analyticsModule').factory('AnalyticsService',['ApiGatewayService','CategorySpend','$q',function(ApiGatewayService,CategorySpend,$q){
var service={};
service.getCategoryWiseSpending=function(dateRange){
var params=dateRange||{};
return ApiGatewayService.get('/analytics/category-spending',params).then(function(data){
var categories=(data.categories||[]).map(function(catData){
return new CategorySpend(catData);
});
return categories;
}).catch(function(error){
console.error('Error fetching category spending:',error);
return $q.reject(error);
});
};
service.getSpendingTrends=function(params){
return ApiGatewayService.get('/analytics/spending-trends',params).then(function(data){
return data||{};
}).catch(function(error){
console.error('Error fetching spending trends:',error);
return $q.reject(error);
});
};
return service;
}]);
})();