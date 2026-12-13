(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',['$http','$q','MockDataService',function($http,$q,MockDataService){
var self=this;
self.getCategorySpending=function(){
var deferred=$q.defer();
setTimeout(function(){
var data=MockDataService.getCategorySpending();
deferred.resolve(data);
},500);
return deferred.promise;
};
self.getMonthlyTrends=function(){
var deferred=$q.defer();
setTimeout(function(){
var data=MockDataService.getMonthlyTrends();
deferred.resolve(data);
},500);
return deferred.promise;
};
}]);
})();