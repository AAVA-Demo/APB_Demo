(function(){
'use strict';
angular.module('app.cardManagement')
.service('CardManagementService',['UserProfileService','CreditCardRepositoryService','$q',function(UserProfileService,CreditCardRepositoryService,$q){
var vm=this;
vm.getUserCards=function(){
return UserProfileService.getProfile().then(function(profile){
return CreditCardRepositoryService.fetchCardDetails(profile.cardIds);
});
};
}]);
})();