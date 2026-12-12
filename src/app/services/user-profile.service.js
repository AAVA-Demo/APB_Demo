(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['$http','$q',function($http,$q){
var self=this;
self.getUserCards=function(userId){
var deferred=$q.defer();
var mockCardIds=['card-001','card-002','card-003'];
deferred.resolve(mockCardIds);
return deferred.promise;
};
}]);
})();