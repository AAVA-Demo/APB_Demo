(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['$http','$q',function($http,$q){
var self=this;
self.getUserProfile=function(userId){
var mockProfile={userId:userId,cardIds:['card001','card002','card003']};
return $q.resolve(mockProfile);
};
}]);
UserProfileService.$inject=['$http','$q'];
})();