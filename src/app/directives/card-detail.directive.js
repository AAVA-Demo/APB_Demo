(function(){
'use strict';
angular.module('creditCardApp').directive('cardDetail',[function(){
return{
restrict:'E',scope:{card:'=',detailed:'='},templateUrl:'src/app/directives/card-detail.template.html'
};
}]);
})();