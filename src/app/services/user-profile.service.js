(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',UserProfileService);
UserProfileService.$inject=['$http','$q','AuthService'];
function UserProfileService($http,$q,AuthService){
var vm=this;
var mockProfile={userId:'demo_user_123',userName:'John Doe',email:'john.doe@example.com',registeredCardIds:['card_001','card_002','card_003']};
vm.getUserProfile=function(userId){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockProfile);
},200);
return deferred.promise;
};
}
})();