(function(){
'use strict';
angular.module('analyticsModule').service('DataAnalyticsService',['$http','$q',function($http,$q){
var self=this;
self.fetchPrecomputedAnalytics=function(period){
return $http.get('/api/analytics/precomputed',{params:{period:period}}).then(function(response){
return response.data||{categorySpending:[],monthlyTrends:[],totalSpending:0};
},function(error){
return $q.reject(error);
});
};
}]);
})();