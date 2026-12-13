(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',['ApiFactory','$q',function(ApiFactory,$q){
this.getSpendingTrends=function(startDate,endDate){
var params={start:startDate,end:endDate};
return ApiFactory.get('/api/analytics/trends',params).then(function(data){
return data.trends||[];
},function(error){
return $q.reject(error);
});
};
}]);
})();