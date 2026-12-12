(function(){
'use strict';
angular.module('creditCardApp').service('TransactionHistoryService',['$http','$q',function($http,$q){
var self=this;
self.getMonthlyTrends=function(cardId){
var deferred=$q.defer();
var mockTrends=[{month:'Jan',spend:Math.floor(Math.random()*5000)+2000},{month:'Feb',spend:Math.floor(Math.random()*5000)+2000},{month:'Mar',spend:Math.floor(Math.random()*5000)+2000}];
setTimeout(function(){
deferred.resolve(mockTrends);
},100);
return deferred.promise;
};
}]);
})();