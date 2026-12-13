(function(){
'use strict';
angular.module('creditCardApp').service('DashboardService',['$http','$q','MockDataService',function($http,$q,MockDataService){
var self=this;
self.getDashboardSummary=function(){
var deferred=$q.defer();
setTimeout(function(){
var summary=MockDataService.getDashboardSummary();
deferred.resolve(summary);
},500);
return deferred.promise;
};
}]);
})();