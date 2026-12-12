(function(){
'use strict';
angular.module('analyticsModule').directive('categoryChart',['ChartConfigService','CATEGORY_CONSTANTS',function(ChartConfigService,CATEGORY_CONSTANTS){
return{restrict:'E',scope:{data:'=',chartType:'@',onSegmentClick:'&'},template:'<canvas id="categoryChart" width="400" height="400"></canvas>',link:function(scope,element,attrs){
let chartInstance=null;
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
scope.$watch('data',function(newData){
if(!newData||newData.length===0)return;
if(chartInstance){
chartInstance.destroy();
}
const chartType=scope.chartType||'pie';
let config=null;
if(chartType==='pie'){
config=ChartConfigService.getDefaultPieConfig();
}else if(chartType==='bar'){
config=ChartConfigService.getDefaultBarConfig();
}else if(chartType==='line'){
config=ChartConfigService.getDefaultLineConfig();
}
const labels=newData.map(function(item){return item.category;});
const values=newData.map(function(item){return item.totalSpend;});
const colors=ChartConfigService.getCategoryColors();
config.data={labels:labels,datasets:[{data:values,backgroundColor:colors,borderWidth:1}]};
if(config.options.onClick===undefined){
config.options.onClick=function(event,elements){
if(elements.length>0){
const index=elements[0]._index;
const category=labels[index];
scope.onSegmentClick({category:category});
scope.$apply();
}
};
}
chartInstance=new Chart(ctx,config);
},true);
scope.$on('$destroy',function(){
if(chartInstance){
chartInstance.destroy();
}
});
}};
}]);
})();