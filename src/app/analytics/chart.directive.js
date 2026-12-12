(function(){
'use strict';
angular.module('creditCard.analytics').directive('chartDirective',[function(){
return{
restrict:'E',
scope:{chartData:'=',chartType:'=',chartTitle:'='},
template:'<canvas id="{{chartId}}" width="400" height="200"></canvas>',
link:function(scope,element){
scope.chartId='chart_'+Math.random().toString(36).substr(2,9);
scope.$watch('chartData',function(newData){
if(newData&&newData.length>0){
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
let labels,data;
if(scope.chartType==='bar'){
labels=newData.map(function(d){return d.category;});
data=newData.map(function(d){return d.totalSpend;});
}else if(scope.chartType==='line'){
labels=newData.map(function(d){return d.month;});
data=newData.map(function(d){return d.totalSpend;});
}
new Chart(ctx,{
type:scope.chartType,
data:{
labels:labels,
datasets:[{label:scope.chartTitle,data:data,backgroundColor:'rgba(54,162,235,0.5)',borderColor:'rgba(54,162,235,1)',borderWidth:1}]
},
options:{responsive:true,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}
});
}
});
}
};
}]);
})();