(function(){
'use strict';
angular.module('creditCardApp').directive('chartDirective',[function(){
return{
restrict:'E',
scope:{config:'='},
template:'<canvas id="{{chartId}}" width="400" height="300"></canvas>',
link:function(scope,element,attrs){
scope.chartId='chart_'+Math.random().toString(36).substr(2,9);
scope.$watch('config',function(newConfig){
if(newConfig){
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
new Chart(ctx,newConfig);
}
});
}
};
}]);
})();