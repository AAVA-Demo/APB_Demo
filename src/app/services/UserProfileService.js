(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['$http','$q',function($http,$q){
var self=this;
self.getUserProfile=function(){
var deferred=$q.defer();
$http.get('/api/user/profile').then(function(response){
deferred.resolve(response.data);
},function(error){
var mockProfile={
userId:'user-'+Date.now(),
cardIds:['card-001','card-002','card-003','card-004','card-005'],
defaultCardId:'card-001'
};
deferred.resolve(mockProfile);
});
return deferred.promise;
};
}]);
})();