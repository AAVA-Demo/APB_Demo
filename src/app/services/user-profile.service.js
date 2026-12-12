(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['$http','$q',function($http,$q){
const mockUserCards=function(userId){
return{
userId:userId,
cardIds:['c1','c2','c3','c4','c5']
};
};
this.getUserCards=function(userId){
const deferred=$q.defer();
deferred.resolve(mockUserCards(userId));
return deferred.promise;
};
}]);
})();