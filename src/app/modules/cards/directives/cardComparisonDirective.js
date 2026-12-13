(function(){
'use strict';
angular.module('cardManagementModule').directive('cardComparison',[function(){
return{
restrict:'E',
scope:{
selectedCards:'='
},
templateUrl:'src/app/modules/cards/views/card-comparison-template.html'
};
}]);
})();