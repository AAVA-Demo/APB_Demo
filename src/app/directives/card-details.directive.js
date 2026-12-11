(function(){
'use strict';
angular.module('cardManagementModule').directive('cardDetails',[function(){
return{
restrict:'A',
scope:{card:'='},
templateUrl:'src/app/directives/card-details.template.html'
};
}]);
})();