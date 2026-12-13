(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['$http','$q',function($http,$q){
var self=this;
var mockProfile={userId:'user123',linkedCards:['cc1','cc2','cc3']};
self.getProfile=function(userId){
var deferred=$q.defer();
setTimeout(function(){deferred.resolve(angular.copy(mockProfile));},200);
return deferred.promise;
};
}]);
})();