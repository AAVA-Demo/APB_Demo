(function(){
'use strict';
angular.module('creditCardApp').directive('chartVisualization',[function(){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@'},
template:'<canvas id="{{chartId}}"></canvas>',
link:function(scope,element,attrs){
scope.chartId='chart_'+Math.random().toString(36).substr(2,9);
scope.$watch('chartData',function(newVal){
if(newVal&&newVal.length>0){
var ctx=document.getElementById(scope.chartId);
if(ctx){
new Chart(ctx,{
type:scope.chartType||'bar',
data:{
labels:newVal.map(function(d){return d.label;}),
datasets:[{data:newVal.map(function(d){return d.value;}),backgroundColor:'#36A2EB'}]
},
options:{responsive:true}
});
}
}
});
}
};
}]);
})();