import { StackActions } from '@react-navigation/routers';
import * as React from 'react';
import {createNavigationContainerRef} from '@react-navigation/native';

export const isReadyRef = React.createRef();

export const navigationRef = createNavigationContainerRef();


export function navigate(name, params) {
  if (isReadyRef.current && navigationRef.current) {
    // Perform navigation if the app has mounted
    navigationRef.current.navigate(name, params);
  } else {
    // You can decide what to do if the app hasn't mounted
    // You can ignore this, or add these actions to a queue you can call later
  }
}

export function navigateReplace(name, param) {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(
      StackActions.replace(name, {
        param,
      }),
    );
  }
}
