(function(){
'use strict';
angular.module('multiCardManagement').service('UserProfileService',UserProfileService);
UserProfileService.$inject=['$http','$q','AuthService'];
function UserProfileService($http,$q,AuthService){
var vm=this;
vm.getUserProfile=function(){
var deferred=$q.defer();
var mockProfile={userId:'U001',linkedCardIds:['C001','C002','C003','C004','C005','C006','C007','C008','C009','C010'],defaultCardId:'C001',preferences:{}};
setTimeout(function(){
deferred.resolve(mockProfile);
},300);
return deferred.promise;
};
}
})();